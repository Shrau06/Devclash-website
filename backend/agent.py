import os
import json
import time
import hashlib
import requests
from groq import Groq
from dotenv import load_dotenv

# .env फाईल लोड करा
load_dotenv()

class TransactionAgent:
    def __init__(self):
        self.client = Groq(api_key=os.getenv("GROQ_API_KEY"))
        self.model = "llama-3.1-8b-instant"
        self.app_key = os.getenv("GOPLUS_APP_KEY")
        self.app_secret = os.getenv("GOPLUS_APP_SECRET")

        # Trusted addresses for quick matching
        self.VERIFIED_REGISTRY = {
            "0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D": "Uniswap V2 Router",
            "0xE592427A0AEce92De3Edee1F18E0157C05861564": "Uniswap V3 Router",
            "0x7d2768dE32b0b80b7a3454c06BdAc94A69DDc7A9": "Aave V2 Pool"
        }

    def _get_goplus_security(self, address):
        """GoPlus API कडून security डेटा मिळवण्यासाठी (Marathi: Security Check)"""
        if not self.app_key or not self.app_secret:
            return {"error": "API Keys missing"}

        timestamp = str(int(time.time()))
        # Signature तयार करणे (SHA1 logic)
        auth_string = f"{self.app_key}{timestamp}{self.app_secret}"
        signature = hashlib.sha1(auth_string.encode()).hexdigest()

        # Chain ID 1 = Ethereum. तुम्ही 56 (BSC) सुद्धा वापरू शकता.
        url = f"https://api.gopluslabs.io/api/v1/address_security/{address}?chain_id=1"
        headers = {
            "Authorization": signature,
            "App-Key": self.app_key,
            "Timestamp": timestamp
        }

        try:
            response = requests.get(url, headers=headers, timeout=5)
            if response.status_code == 200:
                return response.json().get("result", {})
            return {}
        except Exception as e:
            print(f"GoPlus API Error: {e}")
            return {}

    def analyze(self, text: str):
        # 1. टेक्स्ट मधून address शोधणे (Simple extraction)
        # ही logic फक्त test साठी आहे, real app मध्ये regex वापरावा लागतो.
        detected_address = ""
        words = text.split()
        for word in words:
            if word.startswith("0x") and len(word) >= 42:
                detected_address = word
                break

        # 2. Local Registry आणि GoPlus कडून डेटा गोळा करणे
        is_verified = self.VERIFIED_REGISTRY.get(detected_address, "Unknown Address")
        security_data = {}
        if detected_address:
            security_data = self._get_goplus_security(detected_address)

        # 3. AI ला डेटा पाठवणे (The Brain Logic)
        prompt = f"""
        You are a Web3 Security Expert. Analyze this transaction:
        User Input: "{text}"
        
        Security Facts:
        - Registry Match: {is_verified}
        - GoPlus 'is_malicious' flag: {security_data.get('is_malicious', '0')}
        - Blacklist info: {security_data.get('data_source', 'Clean')}
        - Honeypot check: {security_data.get('honeypot', 'N/A')}

        Instructions:
        1. If 'is_malicious' is 1, Risk is HIGH, Decision is BLOCK.
        2. If Address is in Registry, Risk is LOW, Decision is APPROVE.
        3. Otherwise, use your judgment based on the intent.

        Return strictly JSON:
        {{
            "type": "transfer|approve|swap",
            "risk": "Low|Medium|High",
            "reason": "Explain the security data found",
            "explanation": "Simple summary for the user",
            "decision": "APPROVE|WARN|BLOCK"
        }}
        """

        response = self.client.chat.completions.create(
            model=self.model,
            messages=[{"role": "user", "content": prompt}],
            response_format={"type": "json_object"}
        )
        return json.loads(response.choices[0].message.content)

    def chat(self, question: str):
        response = self.client.chat.completions.create(
            model=self.model,
            messages=[{"role": "user", "content": question}]
        )
        return response.choices[0].message.content