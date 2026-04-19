import os
import json
import time
import hashlib
import requests
import re
from groq import Groq
from dotenv import load_dotenv

# Load .env file
load_dotenv()

class TransactionAgent:
    def __init__(self):
        self.client = Groq(api_key=os.getenv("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"))
        self.model = "llama-3.1-8b-instant"
        self.app_key = os.getenv("3938KufbGAr78p4tH8wV")
        self.app_secret = os.getenv("rdskvsTqGx7B4SyDEuzaFtUE4QB2EGK5")

        # Trusted addresses
        self.VERIFIED_REGISTRY = {
            "0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D": "Uniswap V2 Router",
            "0xE592427A0AEce92De3Edee1F18E0157C05861564": "Uniswap V3 Router",
            "0x7d2768dE32b0b80b7a3454c06BdAc94A69DDc7A9": "Aave V2 Pool"
        }

    def _get_goplus_security(self, address):
        if not self.app_key or not self.app_secret:
            return {}

        timestamp = str(int(time.time()))
        auth_string = f"{self.app_key}{timestamp}{self.app_secret}"
        signature = hashlib.sha1(auth_string.encode()).hexdigest()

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

    def _extract_address(self, text):
        """Better Ethereum address detection using regex"""
        match = re.search(r"0x[a-fA-F0-9]{40}", text)
        return match.group(0) if match else ""

    def analyze(self, text: str):
        # 1. Extract address
        detected_address = self._extract_address(text)

        # 2. Get security data
        is_verified = self.VERIFIED_REGISTRY.get(detected_address, "Unknown Address")
        security_data = {}
        if detected_address:
            security_data = self._get_goplus_security(detected_address)

        # 3. Prompt
        prompt = f"""
You are a Web3 Security Expert. Analyze this transaction.

User Input: "{text}"

Security Facts:
- Registry Match: {is_verified}
- GoPlus is_malicious: {security_data.get('is_malicious', '0')}
- Blacklist: {security_data.get('data_source', 'Clean')}
- Honeypot: {security_data.get('honeypot', 'N/A')}

Rules:
- Do NOT use markdown, stars (*), or formatting symbols.
- Keep explanation max 2 lines.
- Keep reason max 2 lines.
- Total response must be short (5–6 lines max).
- Output only valid JSON.

Decision Logic:
1. If is_malicious = 1 → HIGH → BLOCK
2. If address is verified → LOW → APPROVE
3. Otherwise → MEDIUM → WARN

Return JSON:
{{
  "type": "transfer|approve|swap",
  "risk": "Low|Medium|High",
  "reason": "short reason",
  "explanation": "short explanation",
  "decision": "APPROVE|WARN|BLOCK"
}}
"""

        response = self.client.chat.completions.create(
            model=self.model,
            messages=[{"role": "user", "content": prompt}],
            response_format={"type": "json_object"},
            temperature=0
        )

        return json.loads(response.choices[0].message.content)

    def chat(self, question: str):
        prompt = f"""
Answer the user's question in a simple way.
- No markdown or stars
- Max 5 lines only
- Clear and beginner-friendly

Question: {question}
"""

        response = self.client.chat.completions.create(
            model=self.model,
            messages=[{"role": "user", "content": prompt}],
            temperature=0.5
        )

        return response.choices[0].message.content.strip()