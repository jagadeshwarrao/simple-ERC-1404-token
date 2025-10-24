# Simple Restricted Token Standard (ERC-1404)

**Simple Restricted Token Standard** provides a framework for creating ERC-20 tokens with **transfer restrictions**, enabling issuers to enforce regulatory, compliance, or bespoke business rules on token transfers. This standard is designed to be **modular, extensible, and developer-friendly**, allowing composable smart contracts that enforce a variety of transfer restriction patterns.

Learn more about the specification: [ERC-1404](https://github.com/ethereum/EIPs/issues/1404)

---

## Table of Contents

1. [Overview](#overview)  
2. [Use Cases](#use-cases)  
   - [Developers](#for-developers)  
   - [Lawyers & Compliance](#for-lawyers)  
   - [Issuers](#for-issuers)  
3. [The Standard](#the-standard)  
4. [Example Implementations](#example-implementations)  
5. [Other Standards & Compatibility](#other-standards--compatibility)  
6. [Getting Started](#getting-started)  
7. [License](#license)

---

## Overview

ERC-1404 extends the popular **ERC-20 token standard** by adding the ability to detect and enforce **transfer restrictions**.  

Key principles:
- **Small, reusable contracts**: Each restriction can be implemented in its own contract and combined via inheritance.  
- **Deterministic behavior**: Transfers are either allowed or blocked based on the defined rules.  
- **Transparency**: Users receive human-readable restriction messages when transfers fail.

---

## Use Cases

### For Developers

ERC-1404 promotes clean and modular smart contract design:

- Write **small, reusable contracts** responsible for specific transfer restrictions.  
- Compose multiple restrictions using **contract inheritance** to create custom restricted token contracts.  
- Maintain separation of concerns, making the contracts easier to audit, test, and extend.

### For Lawyers & Compliance Teams

The standard helps meet legal and regulatory requirements:

- Limit the number of token holders.  
- Restrict token transfers between certain jurisdictions (e.g., US vs. non-US investors).  
- Implement automated responses to compliance violations.

While the standard does not guarantee regulatory compliance, it provides the **technical building blocks** for engineers to implement compliant solutions as guided by counsel.

### For Issuers

Typical questions ERC-1404 addresses:

- How can we **limit token holders** to a maximum number?  
- How can we **prevent flowback** from certain investors or jurisdictions?  
- What happens if a **sanctioned or unauthorized person** obtains the token?  

By implementing ERC-1404, issuers gain a flexible framework to enforce such restrictions programmatically.

---

## The Standard

ERC-1404 builds on **ERC-20**, adding two critical functions:

```solidity
// The Simple Restricted Token Standard Interface

contract ERC1404 is ERC20 {
    // Returns a restriction code; 0 indicates no restriction (success)
    function detectTransferRestriction(address from, address to, uint256 value) public view returns (uint8);

    // Returns a human-readable message corresponding to a restriction code
    function messageForTransferRestriction(uint8 restrictionCode) public view returns (string);
}
```
# Example Implementations & Getting Started

## Example Implementations

ERC-1404 is designed to be **fully composable**. Common transfer restriction patterns include:

- **Account Ownership Percentage**  
- **Account Holding Periods** (Work in Progress)  
- **Number of Accounts Limit**  
- **Account Whitelists**  
- **Token Divisibility Constraints** ([Example](https://github.com/simple-restricted-token/simple-restricted-token-standard/tree/master/contracts/examples/divisibility))  

> Developers can inherit one or multiple restriction contracts to construct a fully customized restricted token.

---

## Other Standards & Compatibility

ERC-1404 can be integrated or extended with high-profile token standards:

- **Polymath ST-20 Token**  
- **Harbor R-Token**  
- **Delaware General Corporations Law (DGCL) ERC-884 Token** — Work in Progress  

These examples demonstrate how ERC-1404 can coexist with other token standards, allowing for broad adoption across regulated environments.

---

