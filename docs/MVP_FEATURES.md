# MVP Feature Checklist

This checklist outlines the absolute minimum features required to launch the first version of the platform.

### Part 1: Investor Portal (Web-Based)
- [ ] User Signup & Login (Email/Password).
- [ ] Basic KYC: Ability for users to upload a National ID photo. Verification will be manual by an admin.
- [ ] Deposit Funds: M-Pesa C2B (Customer-to-Business) integration for users to add money to their platform wallet.
- [ ] Simple Dashboard: A single page showing:
    - Total amount deposited.
    - Total amount currently invested.
    - Returns earned to date.
    - Withdrawable balance.
- [ ] Withdraw Funds: M-Pesa B2C (Business-to-Customer) integration for users to send their balance to their M-Pesa account.

*Note: To keep the MVP simple, investors will not browse or select businesses. The platform's core logic will automatically diversify all investments across the entire pool of approved businesses.*

### Part 2: Business Portal (Web-Based)
- [ ] Multi-step Application Form:
    - Business Details (Name, Location, Industry).
    - Funding Request (Amount, intended use of funds).
- [ ] Document Upload System: A secure way to upload:
    - KRA PIN Certificate.
    - National ID of owner(s).
    - 6-12 months of M-Pesa Business statements or bank statements.
- [ ] Basic Dashboard: A simple view showing:
    - Application status (Pending, Approved, Rejected, Funded).
    - Total loan amount received.
    - Repayment schedule (next payment date and amount).

### Part 3: Admin Backend (The Platform's Internal Control Panel)
- [ ] Secure Admin Login.
- [ ] Business Application Queue: A dashboard listing all businesses that have applied, with access to their submitted data and documents.
- [ ] Manual Vetting Controls: Buttons to `Approve` or `Reject` an application after manual review.
- [ ] Manual Fund Disbursement: A button for an admin to trigger the B2B (Business-to-Business) M-Pesa payment to a newly funded business.
- [ ] Basic Transaction Ledger: A simple, searchable table of all transactions (deposits, withdrawals, investments, repayments) for accounting and support.
