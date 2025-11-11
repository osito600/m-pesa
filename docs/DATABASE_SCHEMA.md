# Database Schema for P2B Investment Platform (MVP)

This document outlines the database schema designed to support the MVP features. The schema is designed to be robust, scalable, and secure, using best practices for financial applications.

```sql
-- Users can be either Investors or Business Owners
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    phone_number VARCHAR(20) UNIQUE NOT NULL, -- For M-Pesa
    role TEXT NOT NULL CHECK (role IN ('INVESTOR', 'BUSINESS_OWNER')),
    kyc_status TEXT NOT NULL DEFAULT 'NOT_SUBMITTED' CHECK (kyc_status IN ('NOT_SUBMITTED', 'PENDING', 'VERIFIED', 'REJECTED')),
    kyc_document_url VARCHAR(255), -- Link to stored ID photo
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Each user has one wallet to manage their funds on the platform
CREATE TABLE wallets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID UNIQUE NOT NULL REFERENCES users(id),
    -- Using DECIMAL for money is crucial to avoid floating-point errors
    balance DECIMAL(15, 2) NOT NULL DEFAULT 0.00,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Businesses applying for funding, linked to a business owner
CREATE TABLE businesses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_id UUID NOT NULL REFERENCES users(id),
    business_name VARCHAR(255) NOT NULL,
    application_status TEXT NOT NULL DEFAULT 'PENDING_REVIEW' CHECK (application_status IN ('PENDING_REVIEW', 'APPROVED', 'REJECTED', 'FUNDED')),
    funding_amount_requested DECIMAL(15, 2) NOT NULL,
    -- Document URLs will point to a secure storage location (like AWS S3)
    kra_pin_url VARCHAR(255),
    business_statement_url VARCHAR(255),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Represents the loan disbursed to a business after successful funding
CREATE TABLE loans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id UUID NOT NULL REFERENCES businesses(id),
    total_amount_disbursed DECIMAL(15, 2) NOT NULL,
    amount_repaid DECIMAL(15, 2) NOT NULL DEFAULT 0.00,
    -- The interest rate charged to the business
    interest_rate_apr DECIMAL(5, 2) NOT NULL,
    status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'REPAID', 'DEFAULTED')),
    disbursed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- This is the critical link between investors and the loans they fund (Many-to-Many)
CREATE TABLE investments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    investor_user_id UUID NOT NULL REFERENCES users(id),
    loan_id UUID NOT NULL REFERENCES loans(id),
    -- The specific amount from this investor allocated to this loan
    amount_invested DECIMAL(15, 2) NOT NULL,
    status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'CLOSED')), -- 'CLOSED' when loan is repaid
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- The master ledger: records every movement of money
CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    wallet_id UUID NOT NULL REFERENCES wallets(id),
    -- Positive for credits (deposit, return), negative for debits (withdraw, invest)
    amount DECIMAL(15, 2) NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('DEPOSIT', 'WITHDRAWAL', 'INVESTMENT_ALLOCATION', 'RETURN_PAYMENT', 'REPAYMENT_FROM_BUSINESS')),
    status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'COMPLETED', 'FAILED')),
    -- For linking to M-Pesa receipts or other external references
    external_reference VARCHAR(255),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### Key Design Decisions:

*   **Data Types**:
    *   `UUID` for primary keys (`id`): Prevents exposing sequential user/transaction counts and is better for security and scalability.
    *   `DECIMAL(15, 2)` for all monetary values: The standard for financial applications to ensure precision and avoid rounding errors.
    *   `TIMESTAMPTZ`: Timestamps with time zones are crucial for creating an unambiguous, auditable financial record.
*   **Relationships**:
    *   A `user` has one `wallet`.
    *   A `user` (with role `BUSINESS_OWNER`) can have many `businesses`.
    *   A `business` can have one `loan` at a time (for the MVP).
    *   The `investments` table creates the many-to-many link: one `loan` is funded by many `investments`, and one `user` (investor) can make many `investments`.
*   **Status Columns**: Using `status` columns (e.g., `kyc_status`, `application_status`) is essential for tracking entities as they move through the business workflows.
