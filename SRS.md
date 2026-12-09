# Family Finance Management (FFM) - Software Requirements Specification (SRS)


| Version | Date | Author | Change |
|---------|------|--------|--------|
| 1.0 | 08-Dec-2026 | Homer Truong | Initial draft |

---

## Table of Contents

- [1. Introduction](#1-introduction)
  - [1.1 Purpose](#11-purpose)
  - [1.2 Scope](#12-scope)
    - [1.2.1 Product Positioning](#121-product-positioning)
  - [1.3 Assumptions and Constraints](#13-assumptions-and-constraints)
    - [1.3.1 Assumptions](#131-assumptions)
    - [1.3.2 Constraints](#132-constraints)
  - [1.4 Definitions and Acronyms](#14-definitions-and-acronyms)
  - [1.5 Roles and Actors](#15-roles-and-actors)
  - [1.6 Out of Scope](#16-out-of-scope)
  - [1.7 Related Documents](#17-related-documents)
- [2. Conceptual Domain Model](#2-conceptual-domain-model)
  - [2.1 Domain Diagram](#21-domain-diagram)
  - [2.2 Domain Entity](#22-domain-entity)
  - [2.3 Entity Relationship and Cardinality](#23-entity-relationship-and-cardinality)
  - [2.4 Business Rules](#24-business-rules)
- [3. Functional Requirements (FR)](#3-functional-requirements-fr)
  - [3.1 Role Management](#31-role-management)
  - [3.2 User Management](#32-user-management)
  - [3.3 Family Management](#33-family-management)
  - [3.4 Member Management](#34-member-management)
  - [3.5 Wallet Management](#35-wallet-management)
  - [3.6 Category Management](#36-category-management)
  - [3.7 Transaction Management](#37-transaction-management)
  - [3.8 Budget Tracking](#38-budget-tracking)
  - [3.9 Asset Management](#39-asset-management)
  - [3.10 Liability Management](#310-liability-management)
  - [3.11 Investment Management](#311-investment-management)
  - [3.12 Goal Tracking](#312-goal-tracking)
  - [3.13 Financial Planning](#313-financial-planning)
  - [3.14 Financial Notification](#314-financial-notification)
  - [3.15 Financial Data Import & Export](#315-financial-data-import--export)
  - [3.16 Intelligent Financial Data Processing](#316-intelligent-financial-data-processing)
  - [3.17 Intelligent Financial Analysis](#317-intelligent-financial-analysis)
  - [3.18 AI Financial Assistant](#318-ai-financial-assistant)
  - [3.19 Financial Reporting](#319-financial-reporting)
  - [3.20 Dashboard](#320-dashboard)
- [4. Non-Functional Requirements (NFR)](#4-non-functional-requirements-nfr)
  - [4.1 Performance](#41-performance)
  - [4.2 Availability](#42-availability)
  - [4.3 Scalability](#43-scalability)
  - [4.4 Security](#44-security)
    - [4.4.1 Authentication](#441-authentication)
    - [4.4.2 Authorization](#442-authorization)
  - [4.5 Privacy](#45-privacy)
  - [4.6 Reliability](#46-reliability)
- [5. User Experience Requirements (UXR)](#5-user-experience-requirements-uxr)
  - [5.1 Clarity](#51-clarity)
  - [5.2 Fast Onboarding](#52-fast-onboarding)
  - [5.3 Immediate Feedback](#53-immediate-feedback)
- [6. Business Flows](#6-business-flows)
  - [6.1 Main Business Flow — End-to-End Family Journey](#61-main-business-flow--end-to-end-family-journey)
  - [6.2 Supporting BF — Account Access and Recovery](#62-supporting-bf--account-access-and-recovery)
  - [6.3 Supporting BF — Family and Member Management](#63-supporting-bf--family-and-member-management)
  - [6.4 Supporting BF — Platform Administration](#64-supporting-bf--platform-administration)
  - [6.5 Supporting BF — Wallet Management](#65-supporting-bf--wallet-management)
  - [6.6 Supporting BF — Category Management](#66-supporting-bf--category-management)
  - [6.7 Supporting BF — Transaction Management](#67-supporting-bf--transaction-management)
  - [6.8 Supporting BF — Budget Management](#68-supporting-bf--budget-management)
  - [6.9 Supporting BF — Asset and Liability Management](#69-supporting-bf--asset-and-liability-management)
  - [6.10 Supporting BF — Investment Management](#610-supporting-bf--investment-management)
  - [6.11 Supporting BF — Goal Management](#611-supporting-bf--goal-management)
  - [6.12 Supporting BF — Financial Planning](#612-supporting-bf--financial-planning)
  - [6.13 Supporting BF — Notification Handling](#613-supporting-bf--notification-handling)
  - [6.14 Supporting BF — Data Import and Export](#614-supporting-bf--data-import-and-export)
  - [6.15 Supporting BF — AI Data Capture](#615-supporting-bf--ai-data-capture)
  - [6.16 Supporting BF — Financial Insights](#616-supporting-bf--financial-insights)
  - [6.17 Supporting BF — AI Financial Assistant](#617-supporting-bf--ai-financial-assistant)
  - [6.18 Supporting BF — Reporting and Dashboard](#618-supporting-bf--reporting-and-dashboard)
- [7. Features and User Stories](#7-features-and-user-stories)
  - [7.1 System Security (SS)](#71-system-security-ss)
    - [7.1.1 SS-US-01: Login (ADMIN, PARENT, CHILD) [MVP]](#711-ss-us-01-login-admin-parent-child-mvp)
    - [7.1.2 SS-US-02: Logout (ADMIN, PARENT, CHILD) [MVP]](#712-ss-us-02-logout-admin-parent-child-mvp)
    - [7.1.3 SS-US-03: Recover Account Access (ADMIN, PARENT, CHILD)](#713-ss-us-03-recover-account-access-admin-parent-child)
  - [7.2 User Management (UM)](#72-user-management-um)
    - [7.2.1 UM-US-01: Register an FFM Account (Visitor) [MVP]](#721-um-us-01-register-an-ffm-account-visitor-mvp)
    - [7.2.2 UM-US-02: List Users (ADMIN)](#722-um-us-02-list-users-admin)
    - [7.2.3 UM-US-03: Search Users (ADMIN)](#723-um-us-03-search-users-admin)
    - [7.2.4 UM-US-04: View My Profile (ADMIN, PARENT, CHILD)](#724-um-us-04-view-my-profile-admin-parent-child)
    - [7.2.5 UM-US-05: Update My Profile (ADMIN, PARENT, CHILD)](#725-um-us-05-update-my-profile-admin-parent-child)
    - [7.2.6 UM-US-06: Verify My Email Address (Visitor) [MVP]](#726-um-us-06-verify-my-email-address-visitor-mvp)
    - [7.2.7 UM-US-07: Change My Password (ADMIN, PARENT, CHILD)](#727-um-us-07-change-my-password-admin-parent-child)
  - [7.3 Family Management (FM)](#73-family-management-fm)
    - [7.3.1 FM-US-01: List Families (ADMIN)](#731-fm-us-01-list-families-admin)
    - [7.3.2 FM-US-02: Search Families (ADMIN)](#732-fm-us-02-search-families-admin)
    - [7.3.3 FM-US-03: View My Family (PARENT, CHILD)](#733-fm-us-03-view-my-family-parent-child)
    - [7.3.4 FM-US-04: View a Family (ADMIN)](#734-fm-us-04-view-a-family-admin)
    - [7.3.5 FM-US-05: Update the Family Settings (PARENT)](#735-fm-us-05-update-the-family-settings-parent)
    - [7.3.6 FM-US-06: Close a Family (ADMIN)](#736-fm-us-06-close-a-family-admin)
    - [7.3.7 FM-US-07: Maintain Exchange Rates (PARENT)](#737-fm-us-07-maintain-exchange-rates-parent)
    - [7.3.8 FM-US-08: Suspend a Family (ADMIN)](#738-fm-us-08-suspend-a-family-admin)
    - [7.3.9 FM-US-09: Reactivate a Family (ADMIN)](#739-fm-us-09-reactivate-a-family-admin)
  - [7.4 Member Management (MM)](#74-member-management-mm)
    - [7.4.1 MM-US-01: Invite a Member (PARENT)](#741-mm-us-01-invite-a-member-parent)
    - [7.4.2 MM-US-02: List Members and Pending Invitations (PARENT)](#742-mm-us-02-list-members-and-pending-invitations-parent)
    - [7.4.3 MM-US-03: Search Members (PARENT)](#743-mm-us-03-search-members-parent)
    - [7.4.4 MM-US-04: View a Member (PARENT)](#744-mm-us-04-view-a-member-parent)
    - [7.4.5 MM-US-05: Change a Member's Role (PARENT)](#745-mm-us-05-change-a-members-role-parent)
    - [7.4.6 MM-US-06: Remove a Member (PARENT)](#746-mm-us-06-remove-a-member-parent)
    - [7.4.7 MM-US-07: Cancel a Pending Invitation (PARENT)](#747-mm-us-07-cancel-a-pending-invitation-parent)
    - [7.4.8 MM-US-08: Accept an Invitation (Visitor)](#748-mm-us-08-accept-an-invitation-visitor)
  - [7.5 Wallet Management (WM)](#75-wallet-management-wm)
    - [7.5.1 WM-US-01: Create a Wallet (PARENT, CHILD) [MVP]](#751-wm-us-01-create-a-wallet-parent-child-mvp)
    - [7.5.2 WM-US-02: List Wallets (PARENT, CHILD) [MVP]](#752-wm-us-02-list-wallets-parent-child-mvp)
    - [7.5.3 WM-US-03: Search Wallets (PARENT, CHILD)](#753-wm-us-03-search-wallets-parent-child)
    - [7.5.4 WM-US-04: View a Wallet (PARENT, CHILD) [MVP]](#754-wm-us-04-view-a-wallet-parent-child-mvp)
    - [7.5.5 WM-US-05: Update a Wallet (PARENT, CHILD)](#755-wm-us-05-update-a-wallet-parent-child)
    - [7.5.6 WM-US-06: Delete a Wallet (PARENT, CHILD)](#756-wm-us-06-delete-a-wallet-parent-child)
    - [7.5.7 WM-US-07: Set a Wallet as default (PARENT, CHILD)](#757-wm-us-07-set-a-wallet-as-default-parent-child)
  - [7.6 Category Management (CM)](#76-category-management-cm)
    - [7.6.1 CM-US-01: Create a Category (PARENT) [MVP]](#761-cm-us-01-create-a-category-parent-mvp)
    - [7.6.2 CM-US-02: List Categories (PARENT, CHILD) [MVP]](#762-cm-us-02-list-categories-parent-child-mvp)
    - [7.6.3 CM-US-03: Search Categories (PARENT, CHILD)](#763-cm-us-03-search-categories-parent-child)
    - [7.6.4 CM-US-04: View a Category (PARENT, CHILD)](#764-cm-us-04-view-a-category-parent-child)
    - [7.6.5 CM-US-05: Update a Category (PARENT)](#765-cm-us-05-update-a-category-parent)
    - [7.6.6 CM-US-06: Delete a Category (PARENT)](#766-cm-us-06-delete-a-category-parent)
  - [7.7 Transaction Management (TM)](#77-transaction-management-tm)
    - [7.7.1 TM-US-01: Create a Transaction for a Wallet (PARENT, CHILD) [MVP]](#771-tm-us-01-create-a-transaction-for-a-wallet-parent-child-mvp)
    - [7.7.2 TM-US-02: List Transactions (PARENT, CHILD) [MVP]](#772-tm-us-02-list-transactions-parent-child-mvp)
    - [7.7.3 TM-US-03: Search Transactions by Wallet, Category, Type, or Date Range (PARENT, CHILD)](#773-tm-us-03-search-transactions-by-wallet-category-type-or-date-range-parent-child)
    - [7.7.4 TM-US-04: View a Transaction (PARENT, CHILD) [MVP]](#774-tm-us-04-view-a-transaction-parent-child-mvp)
    - [7.7.5 TM-US-05: Update a Transaction (PARENT, CHILD)](#775-tm-us-05-update-a-transaction-parent-child)
    - [7.7.6 TM-US-06: Delete a Transaction (PARENT, CHILD)](#776-tm-us-06-delete-a-transaction-parent-child)
    - [7.7.7 TM-US-07: Create a RecurringTransaction (PARENT, CHILD)](#777-tm-us-07-create-a-recurringtransaction-parent-child)
    - [7.7.8 TM-US-08: List RecurringTransactions (PARENT, CHILD)](#778-tm-us-08-list-recurringtransactions-parent-child)
    - [7.7.9 TM-US-09: Update a RecurringTransaction (PARENT, CHILD)](#779-tm-us-09-update-a-recurringtransaction-parent-child)
    - [7.7.10 TM-US-10: Delete a RecurringTransaction (PARENT, CHILD)](#7710-tm-us-10-delete-a-recurringtransaction-parent-child)
    - [7.7.11 TM-US-11: Transfer Money Between Wallets (PARENT, CHILD)](#7711-tm-us-11-transfer-money-between-wallets-parent-child)
    - [7.7.12 TM-US-12: View a Transaction's Change History (PARENT, CHILD)](#7712-tm-us-12-view-a-transactions-change-history-parent-child)
  - [7.8 Budget Management (BM)](#78-budget-management-bm)
    - [7.8.1 BM-US-01: Create a Budget (PARENT, CHILD) [MVP]](#781-bm-us-01-create-a-budget-parent-child-mvp)
    - [7.8.2 BM-US-02: List Budgets (PARENT, CHILD) [MVP]](#782-bm-us-02-list-budgets-parent-child-mvp)
    - [7.8.3 BM-US-03: Search Budgets (PARENT, CHILD)](#783-bm-us-03-search-budgets-parent-child)
    - [7.8.4 BM-US-04: View a Budget (PARENT, CHILD) [MVP]](#784-bm-us-04-view-a-budget-parent-child-mvp)
    - [7.8.5 BM-US-05: Update a Budget (PARENT, CHILD)](#785-bm-us-05-update-a-budget-parent-child)
    - [7.8.6 BM-US-06: Delete a Budget (PARENT, CHILD)](#786-bm-us-06-delete-a-budget-parent-child)
    - [7.8.7 BM-US-07: View Family Budget Performance (PARENT)](#787-bm-us-07-view-family-budget-performance-parent)
  - [7.9 Asset Management (AM)](#79-asset-management-am)
    - [7.9.1 AM-US-01: Create an Asset (PARENT, CHILD)](#791-am-us-01-create-an-asset-parent-child)
    - [7.9.2 AM-US-02: List Assets (PARENT, CHILD)](#792-am-us-02-list-assets-parent-child)
    - [7.9.3 AM-US-03: Search Assets (PARENT, CHILD)](#793-am-us-03-search-assets-parent-child)
    - [7.9.4 AM-US-04: View an Asset (PARENT, CHILD)](#794-am-us-04-view-an-asset-parent-child)
    - [7.9.5 AM-US-05: Update an Asset (PARENT, CHILD)](#795-am-us-05-update-an-asset-parent-child)
    - [7.9.6 AM-US-06: Delete an Asset (PARENT, CHILD)](#796-am-us-06-delete-an-asset-parent-child)
    - [7.9.7 AM-US-07: Update an Asset's Valuation (PARENT, CHILD)](#797-am-us-07-update-an-assets-valuation-parent-child)
    - [7.9.8 AM-US-08: Record an Asset Acquisition or Disposal (PARENT, CHILD)](#798-am-us-08-record-an-asset-acquisition-or-disposal-parent-child)
  - [7.10 Liability Management (LM)](#710-liability-management-lm)
    - [7.10.1 LM-US-01: Create a Liability (PARENT, CHILD)](#7101-lm-us-01-create-a-liability-parent-child)
    - [7.10.2 LM-US-02: List Liabilities (PARENT, CHILD)](#7102-lm-us-02-list-liabilities-parent-child)
    - [7.10.3 LM-US-03: Search Liabilities (PARENT, CHILD)](#7103-lm-us-03-search-liabilities-parent-child)
    - [7.10.4 LM-US-04: View a Liability (PARENT, CHILD)](#7104-lm-us-04-view-a-liability-parent-child)
    - [7.10.5 LM-US-05: Update a Liability (PARENT, CHILD)](#7105-lm-us-05-update-a-liability-parent-child)
    - [7.10.6 LM-US-06: Delete a Liability (PARENT, CHILD)](#7106-lm-us-06-delete-a-liability-parent-child)
    - [7.10.7 LM-US-07: Record a Liability Activity (PARENT, CHILD)](#7107-lm-us-07-record-a-liability-activity-parent-child)
  - [7.11 Investment Management (IM)](#711-investment-management-im)
    - [7.11.1 IM-US-01: Create an InvestmentPortfolio (PARENT, CHILD)](#7111-im-us-01-create-an-investmentportfolio-parent-child)
    - [7.11.2 IM-US-02: List InvestmentPortfolios (PARENT, CHILD)](#7112-im-us-02-list-investmentportfolios-parent-child)
    - [7.11.3 IM-US-03: View an InvestmentPortfolio (PARENT, CHILD)](#7113-im-us-03-view-an-investmentportfolio-parent-child)
    - [7.11.4 IM-US-04: Update the InvestmentPortfolio Settings (PARENT, CHILD)](#7114-im-us-04-update-the-investmentportfolio-settings-parent-child)
    - [7.11.5 IM-US-05: Delete an InvestmentPortfolio (PARENT, CHILD)](#7115-im-us-05-delete-an-investmentportfolio-parent-child)
    - [7.11.6 IM-US-06: Add an Investment (PARENT, CHILD)](#7116-im-us-06-add-an-investment-parent-child)
    - [7.11.7 IM-US-07: Search Investments (PARENT, CHILD)](#7117-im-us-07-search-investments-parent-child)
    - [7.11.8 IM-US-08: View an Investment (PARENT, CHILD)](#7118-im-us-08-view-an-investment-parent-child)
    - [7.11.9 IM-US-09: Update an Investment (PARENT, CHILD)](#7119-im-us-09-update-an-investment-parent-child)
    - [7.11.10 IM-US-10: Delete an Investment (PARENT, CHILD)](#71110-im-us-10-delete-an-investment-parent-child)
    - [7.11.11 IM-US-11: Record an Investment Activity (PARENT, CHILD)](#71111-im-us-11-record-an-investment-activity-parent-child)
    - [7.11.12 IM-US-12: View InvestmentPortfolio Performance (PARENT, CHILD)](#71112-im-us-12-view-investmentportfolio-performance-parent-child)
    - [7.11.13 IM-US-13: View Rebalancing Adjustments (PARENT, CHILD)](#71113-im-us-13-view-rebalancing-adjustments-parent-child)
  - [7.12 Goal Management (GM)](#712-goal-management-gm)
    - [7.12.1 GM-US-01: Create a FinancialGoal (PARENT, CHILD)](#7121-gm-us-01-create-a-financialgoal-parent-child)
    - [7.12.2 GM-US-02: List FinancialGoals (PARENT, CHILD)](#7122-gm-us-02-list-financialgoals-parent-child)
    - [7.12.3 GM-US-03: Search FinancialGoals (PARENT, CHILD)](#7123-gm-us-03-search-financialgoals-parent-child)
    - [7.12.4 GM-US-04: View a FinancialGoal (PARENT, CHILD)](#7124-gm-us-04-view-a-financialgoal-parent-child)
    - [7.12.5 GM-US-05: Update a FinancialGoal (PARENT, CHILD)](#7125-gm-us-05-update-a-financialgoal-parent-child)
    - [7.12.6 GM-US-06: Delete a FinancialGoal (PARENT, CHILD)](#7126-gm-us-06-delete-a-financialgoal-parent-child)
    - [7.12.7 GM-US-07: Close a FinancialGoal (PARENT, CHILD)](#7127-gm-us-07-close-a-financialgoal-parent-child)
    - [7.12.8 GM-US-08: Earmark a Resource for a FinancialGoal (PARENT, CHILD)](#7128-gm-us-08-earmark-a-resource-for-a-financialgoal-parent-child)
    - [7.12.9 GM-US-09: Record a FinancialGoal Contribution or Withdrawal (PARENT, CHILD)](#7129-gm-us-09-record-a-financialgoal-contribution-or-withdrawal-parent-child)
  - [7.13 Financial Planning (FP)](#713-financial-planning-fp)
    - [7.13.1 FP-US-01: Create a FinancialPlan (PARENT, CHILD)](#7131-fp-us-01-create-a-financialplan-parent-child)
    - [7.13.2 FP-US-02: List FinancialPlans (PARENT, CHILD)](#7132-fp-us-02-list-financialplans-parent-child)
    - [7.13.3 FP-US-03: Search FinancialPlans (PARENT, CHILD)](#7133-fp-us-03-search-financialplans-parent-child)
    - [7.13.4 FP-US-04: View a FinancialPlan (PARENT, CHILD)](#7134-fp-us-04-view-a-financialplan-parent-child)
    - [7.13.5 FP-US-05: Update a FinancialPlan (PARENT, CHILD)](#7135-fp-us-05-update-a-financialplan-parent-child)
    - [7.13.6 FP-US-06: Delete a FinancialPlan (PARENT, CHILD)](#7136-fp-us-06-delete-a-financialplan-parent-child)
    - [7.13.7 FP-US-07: Compare a FinancialPlan against Actual Results (PARENT, CHILD)](#7137-fp-us-07-compare-a-financialplan-against-actual-results-parent-child)
    - [7.13.8 FP-US-08: Project the Future Financial Position (PARENT, CHILD)](#7138-fp-us-08-project-the-future-financial-position-parent-child)
    - [7.13.9 FP-US-09: Compare Financial Scenarios (PARENT, CHILD)](#7139-fp-us-09-compare-financial-scenarios-parent-child)
  - [7.14 Notification Handling (NH)](#714-notification-handling-nh)
    - [7.14.1 NH-US-01: View the list of Notifications (PARENT, CHILD) [MVP]](#7141-nh-us-01-view-the-list-of-notifications-parent-child-mvp)
    - [7.14.2 NH-US-02: Search Notifications (PARENT, CHILD)](#7142-nh-us-02-search-notifications-parent-child)
    - [7.14.3 NH-US-03: View a Notification (PARENT, CHILD) [MVP]](#7143-nh-us-03-view-a-notification-parent-child-mvp)
    - [7.14.4 NH-US-04: Dismiss a Notification (PARENT, CHILD)](#7144-nh-us-04-dismiss-a-notification-parent-child)
    - [7.14.5 NH-US-05: Mark a Notification as Read (PARENT, CHILD)](#7145-nh-us-05-mark-a-notification-as-read-parent-child)
    - [7.14.6 NH-US-06: Mark a Notification as Unread (PARENT, CHILD)](#7146-nh-us-06-mark-a-notification-as-unread-parent-child)
    - [7.14.7 NH-US-07: Manage Notification Preferences (PARENT, CHILD)](#7147-nh-us-07-manage-notification-preferences-parent-child)
  - [7.15 Import and Export (IE)](#715-import-and-export-ie)
    - [7.15.1 IE-US-01: Import Financial Data from a File (PARENT, CHILD)](#7151-ie-us-01-import-financial-data-from-a-file-parent-child)
    - [7.15.2 IE-US-02: Review and Confirm an Import (PARENT, CHILD)](#7152-ie-us-02-review-and-confirm-an-import-parent-child)
    - [7.15.3 IE-US-03: Export Financial Data (PARENT, CHILD)](#7153-ie-us-03-export-financial-data-parent-child)
    - [7.15.4 IE-US-04: Export a Financial Report (PARENT, CHILD)](#7154-ie-us-04-export-a-financial-report-parent-child)
  - [7.16 AI Data Capture (ADC)](#716-ai-data-capture-adc)
    - [7.16.1 ADC-US-01: Capture a Transaction from a Natural-Language Description (PARENT, CHILD)](#7161-adc-us-01-capture-a-transaction-from-a-natural-language-description-parent-child)
    - [7.16.2 ADC-US-02: Capture a Transaction from Voice Input (PARENT, CHILD)](#7162-adc-us-02-capture-a-transaction-from-voice-input-parent-child)
    - [7.16.3 ADC-US-03: Capture a Transaction from a Receipt Image (PARENT, CHILD)](#7163-adc-us-03-capture-a-transaction-from-a-receipt-image-parent-child)
    - [7.16.4 ADC-US-04: Capture Transactions from a Financial Document (PARENT, CHILD)](#7164-adc-us-04-capture-transactions-from-a-financial-document-parent-child)
    - [7.16.5 ADC-US-05: List Pending TransactionDrafts (PARENT, CHILD)](#7165-adc-us-05-list-pending-transactiondrafts-parent-child)
    - [7.16.6 ADC-US-06: Review and Confirm a TransactionDraft (PARENT, CHILD)](#7166-adc-us-06-review-and-confirm-a-transactiondraft-parent-child)
    - [7.16.7 ADC-US-07: Give Feedback on a Suggestion (PARENT, CHILD)](#7167-adc-us-07-give-feedback-on-a-suggestion-parent-child)
  - [7.17 Financial Insights (FI)](#717-financial-insights-fi)
    - [7.17.1 FI-US-01: List My FinancialInsights (PARENT, CHILD)](#7171-fi-us-01-list-my-financialinsights-parent-child)
    - [7.17.2 FI-US-02: Search FinancialInsights (PARENT, CHILD)](#7172-fi-us-02-search-financialinsights-parent-child)
    - [7.17.3 FI-US-03: View a FinancialInsight's Explanation (PARENT, CHILD)](#7173-fi-us-03-view-a-financialinsights-explanation-parent-child)
    - [7.17.4 FI-US-04: Dismiss a FinancialInsight (PARENT, CHILD)](#7174-fi-us-04-dismiss-a-financialinsight-parent-child)
    - [7.17.5 FI-US-05: Get Notified of a Proactive FinancialInsight (PARENT, CHILD)](#7175-fi-us-05-get-notified-of-a-proactive-financialinsight-parent-child)
    - [7.17.6 FI-US-06: Rate a FinancialInsight (PARENT, CHILD)](#7176-fi-us-06-rate-a-financialinsight-parent-child)
    - [7.17.7 FI-US-07: View Family-wide FinancialInsights (PARENT)](#7177-fi-us-07-view-family-wide-financialinsights-parent)
  - [7.18 AI Financial Assistant (AFA)](#718-ai-financial-assistant-afa)
    - [7.18.1 AFA-US-01: Ask the AI Financial Assistant about My Finances (PARENT, CHILD)](#7181-afa-us-01-ask-the-ai-financial-assistant-about-my-finances-parent-child)
    - [7.18.2 AFA-US-02: List My AssistantConversations (PARENT, CHILD)](#7182-afa-us-02-list-my-assistantconversations-parent-child)
    - [7.18.3 AFA-US-03: Search AssistantConversations (PARENT, CHILD)](#7183-afa-us-03-search-assistantconversations-parent-child)
    - [7.18.4 AFA-US-04: View an AssistantConversation (PARENT, CHILD)](#7184-afa-us-04-view-an-assistantconversation-parent-child)
    - [7.18.5 AFA-US-05: Delete an AssistantConversation (PARENT, CHILD)](#7185-afa-us-05-delete-an-assistantconversation-parent-child)
    - [7.18.6 AFA-US-06: Evaluate a Scenario with the AI Financial Assistant (PARENT, CHILD)](#7186-afa-us-06-evaluate-a-scenario-with-the-ai-financial-assistant-parent-child)
    - [7.18.7 AFA-US-07: Prepare a Financial Activity with the AI Financial Assistant (PARENT, CHILD)](#7187-afa-us-07-prepare-a-financial-activity-with-the-ai-financial-assistant-parent-child)
  - [7.19 Financial Reporting (RPT)](#719-financial-reporting-rpt)
    - [7.19.1 RPT-US-01: View the Summary Report (PARENT, CHILD) [MVP]](#7191-rpt-us-01-view-the-summary-report-parent-child-mvp)
    - [7.19.2 RPT-US-02: View Income Report (PARENT, CHILD)](#7192-rpt-us-02-view-income-report-parent-child)
    - [7.19.3 RPT-US-03: View Expense Report (PARENT, CHILD)](#7193-rpt-us-03-view-expense-report-parent-child)
    - [7.19.4 RPT-US-04: Filter Reports by Date (PARENT, CHILD)](#7194-rpt-us-04-filter-reports-by-date-parent-child)
    - [7.19.5 RPT-US-05: Filter Reports by Member, Wallet, or Category (PARENT, CHILD)](#7195-rpt-us-05-filter-reports-by-member-wallet-or-category-parent-child)
    - [7.19.6 RPT-US-06: View the Net Worth Report (PARENT, CHILD)](#7196-rpt-us-06-view-the-net-worth-report-parent-child)
    - [7.19.7 RPT-US-07: View the Cash Flow Report (PARENT, CHILD)](#7197-rpt-us-07-view-the-cash-flow-report-parent-child)
    - [7.19.8 RPT-US-08: View Consolidated Family Reports (PARENT)](#7198-rpt-us-08-view-consolidated-family-reports-parent)
  - [7.20 Dashboard (DB)](#720-dashboard-db)
    - [7.20.1 DB-US-01: View the Dashboard (PARENT, CHILD)](#7201-db-us-01-view-the-dashboard-parent-child)
    - [7.20.2 DB-US-02: Filter the Dashboard by Date Range (PARENT, CHILD)](#7202-db-us-02-filter-the-dashboard-by-date-range-parent-child)
    - [7.20.3 DB-US-03: Navigate from a Dashboard Summary to its Detail Screen (PARENT, CHILD)](#7203-db-us-03-navigate-from-a-dashboard-summary-to-its-detail-screen-parent-child)
    - [7.20.4 DB-US-04: View the Consolidated Family Dashboard (PARENT)](#7204-db-us-04-view-the-consolidated-family-dashboard-parent)
  - [Feature-level Release (Overview)](#feature-level-release-overview)
- [8. External Dependencies](#8-external-dependencies)
  - [8.1 Third-Party APIs](#81-third-party-apis)
  - [8.2 Internal Systems / Legacy Services](#82-internal-systems--legacy-services)
  - [8.3 Infrastructure Dependencies](#83-infrastructure-dependencies)

---

## 1. Introduction

### 1.1 Purpose

This document defines the Software Requirements Specification (SRS) for the Family Finance Management (FFM) application.

The purpose of this SRS is to:
- Describe the Functional, Non-Functional and User eXperience Requirements (FR, NFR, UXR) of the FFM product from a real-world product perspective.
- Serve as a baseline requirements document that can evolve over time as the product grows.
- Provide a realistic example of how requirements are specified and maintained in professional software development.

This SRS represents the overall product vision and requirements, independent of any specific release or implementation phase.

### 1.2 Scope

FFM is a software product designed to help individuals and families manage their finances in a structured, transparent, and effective way.

FFM supports both individual and family financial management through a single multi-tenant business model: every customer is a **Family**, which is an independent **Tenant**. An **Individual** is simply a Family with a single Member whose User has the PARENT Role, so individuals and families use the same features.

The FFM system aims to support Users and Families in:
- Recording and organizing financial Transactions — income, expenses, transfers between Wallets, and activities involving Assets, Liabilities, and Investments.
- Managing Wallets, Categories, Budgets, Assets, Liabilities, InvestmentPortfolios, FinancialGoals, and FinancialPlans, either personally or shared within the Family.
- Collaborating as a Family, with PARENT and CHILD Members holding different responsibilities.
- Understanding financial behavior, financial position, and Net Worth through Financial Reports and Dashboards, individually and consolidated for the Family.
- Making better financial decisions based on historical data, plans, and scenarios.
- Reducing manual data entry and understanding their finances with AI assistance: capturing Transactions from natural language, voice, receipts, and documents; receiving explained FinancialInsights; and asking an AI Financial Assistant questions in natural language.

This SRS describes the complete functional scope of the FFM product, including features that may be delivered across multiple releases (e.g. MVP, 1st release, 2nd release, and beyond).

Within the context of this course, FFM is used as a case study product to demonstrate how a real software product is:
- Analyzed from User needs and business goals,
- Defined through structured requirements,
- Incrementally delivered using an MVP-first approach.

While the course focuses on building and demonstrating an MVP implementation, this SRS remains the authoritative requirements document that continues to evolve as the product matures.

#### 1.2.1 Product Positioning

With Financial Intelligence included, FFM covers five fundamental financial management activities:

| Activity | Fundamental customer question | Covered by (FR) |
|----------|-------------------------------|-----------------|
| Financial Tracking | Where does our money go? | §3.5 Wallet, §3.6 Category, §3.7 Transaction, §3.15 Import & Export, §3.19 Reporting |
| Financial Control | Are we managing our money effectively? | §3.8 Budget, §3.14 Notification, §3.19 Reporting, §3.20 Dashboard |
| Wealth Management | How much wealth have we accumulated? | §3.9 Asset, §3.10 Liability, §3.11 Investment, §3.19 Reporting (Net Worth) |
| Financial Planning | Are we prepared for our future? | §3.12 Goal Tracking, §3.13 Financial Planning |
| Financial Intelligence | What should we know, and what can we do better? | §3.16 Intelligent Data Processing, §3.17 Intelligent Analysis, §3.18 AI Financial Assistant |

This leads to the product positioning:

> **FFM – AI-powered Family Finance Management**
>
> *Manage Money. Accumulate Wealth. Plan the Future. Make Smarter Financial Decisions.*

### 1.3 Assumptions and Constraints

#### 1.3.1 Assumptions

- The primary Users are individuals and family members managing personal and shared family finances.
- Users have basic familiarity with digital applications and have access to an email address.
- Financial data is provided by Users, either entered manually or imported from supported files (e.g. spreadsheets and transaction statements); live connections to financial institutions may be added in future releases.
- The FFM product is offered as an internet-hosted service that serves many unrelated Families from one deployment; a home-LAN deployment remains the development and QC environment.
- The FFM product will be developed and delivered incrementally over time.

#### 1.3.2 Constraints

- This SRS describes the full product requirements, not all of which are implemented in the MVP.
- Feature availability may vary by release, depending on priorities, resources, and learning objectives.
- Account registration, email verification, invitations, and account recovery depend on an external email delivery service (§8.1).
- Regulatory compliance, live financial integrations, and advanced analytics may be introduced progressively in later releases.
- Design and implementation details are intentionally excluded and will be addressed in separate Software Design Specifications (SDS).

### 1.4 Definitions and Acronyms

| Term | Definition |
|------|------------|
| FFM | Family Finance Management — the product (formerly PFM, Personal Finance Management) |
| Tenant | An isolated customer space whose data is never visible to other Tenants. In FFM, each Family is one Tenant |
| Family | A Tenant: a group of Members who manage their finances together. A customer Family is created when a User registers; the Platform Family is reserved for System administration |
| Individual | A Family with a single Member whose User has the PARENT Role |
| Platform Family | The single predefined Family that holds the ADMIN; it is not a customer Family and holds no financial data |
| Personal resource | A Wallet, Budget, Asset, Liability, InvestmentPortfolio, FinancialGoal, or FinancialPlan owned by one Member |
| Shared resource | One of the same resources owned by the Family as a whole rather than by a single Member |
| Net Worth | Total Assets minus total Liabilities (BR-27) |
| Reporting currency | The currency a Family chooses for consolidated figures; amounts in other currencies are converted using the Family's exchange rates (BR-29) |
| XIRR | Extended Internal Rate of Return — an annualized return computed from dated cash flows of irregular timing |
| AI | Artificial Intelligence — in FFM, the data capture, financial analysis, and assistant capabilities of §3.16–§3.18 |
| AI Financial Assistant | The System's natural-language assistant that answers questions about a User's authorized financial information and prepares financial activities for the User to confirm (§3.18) |
| MVP | Minimum Viable Product |
| FR | Functional Requirement |
| NFR | Non-Functional Requirement |
| UXR | User Experience Requirement |

### 1.5 Roles and Actors

FFM is an internet-hosted, multi-tenant service. Every User belongs to exactly one Member of exactly one Family and holds exactly one Role (§3.1, BR-18):

| Role / Actor | Description | Example persona |
|--------------|-------------|-----------------|
| Visitor | A person without an active FFM account. A Visitor may register a new account (creating a new Family) or accept an invitation to join an existing Family. Not a Role — once activated, the person becomes a User with a Role | A prospective customer; a family member who has just received an invitation email |
| ADMIN | Manages the FFM platform. The ADMIN belongs to the Platform Family and manages customer Families and their operational status (e.g. suspend, reactivate, close). The ADMIN does **not** view or manage any customer Family's financial information (BR-24) | The FFM operator |
| PARENT | Manages a Family, its Members, and its financial activities: invites and removes Members, manages shared resources, and may view CHILD Members' personal resources (BR-25). Every active customer Family has at least one PARENT (BR-20). An Individual is a Family whose only Member is a PARENT | Dad, Mom; a single person using FFM on their own |
| CHILD | Participates in authorized financial activities within a Family: manages their own personal resources, views shared resources, and records Transactions against shared Wallets (BR-25) | Sister, Brother |

> A person holds exactly one Role. To change responsibilities within a Family (e.g. a CHILD who becomes an adult), a PARENT changes the Member's Role (MM-US-05).

### 1.6 Out of Scope

The following are explicitly excluded from this specification:

- **Membership in multiple Families.** A User participates in exactly one Family at a time (§3.4, BR-19); moving to another Family requires leaving the current one.
- **Spending approval workflows.** PARENTs may view CHILD Members' personal resources (BR-25), but there is no mechanism to approve, block, or limit a Member's Transactions before they are recorded.
- **ADMIN access to customer financial data.** The ADMIN manages Families' operational status only; no ADMIN feature exposes a customer Family's Wallets, Transactions, or other financial information (BR-24).
- **Live bank and institution integrations.** Open banking, bank feeds, and card sync are not supported; Transactions are entered manually or imported from supported files (§3.15).
- **Live market data and exchange-rate feeds.** Asset and Investment current values (BR-15) and the exchange rates used for consolidation (BR-29) are maintained manually by Users; automated price or FX fetching is out of scope.
- **Trading and transaction execution.** FFM monitors Investments and suggests allocation adjustments (§3.11); it does not place orders or move money at any institution.
- **Autonomous AI actions.** AI capabilities never create, modify, or delete financial records without explicit User confirmation (BR-34), never make financial decisions on a User's behalf, and never execute transactions at external institutions.
- **Regulated financial advice.** FinancialInsights and AI Financial Assistant answers support financial understanding and decision-making; they are not licensed investment, tax, or legal advice.
- **External channels for financial Notifications.** Financial Notifications (§3.14) are delivered in-app; email is used only for account verification, invitations, and account recovery (§3.2, §3.4). SMS and push channels are not covered.
- **Tax and regulatory features.** Tax filing support and jurisdiction-specific regulatory reporting are not covered.

### 1.7 Related Documents


| Document | Location | Purpose |
|----------|----------|---------|
| SDS | [SDS.md](SDS.md) | Software Design Specification — architecture and API design |
| RUNBOOK | [RUNBOOK.md](RUNBOOK.md) | Operational guide — how to set up, deploy, and run the FFM application (home-LAN development/QC environment), including first-time setup of the Platform Family and ADMIN, backup, and troubleshooting |

---

## 2. Conceptual Domain Model

> This section defines the "Universe of Discourse" — the real-world entities, their relationships,
> and business rules governing them. It uses business terminology only; implementation details
> (DB types, PKs, API field names) belong in the SDS.
>
> **Sync obligation:** whenever a user story in §7 introduces, renames, or removes a domain
> concept, this section MUST be updated in the same PR. Record the last review below.
>
> **Last synced with §7 User Stories:** 08-Dec-2026

### 2.1 Domain Diagram

```mermaid
classDiagram
    direction TB

    class Family {
        <<AggregateRoot>>
    }
    class User {
        <<AggregateRoot>>
    }
    class Wallet {
        <<AggregateRoot>>
    }
    class Category {
        <<AggregateRoot>>
    }
    class Budget {
        <<AggregateRoot>>
    }
    class Asset {
        <<AggregateRoot>>
    }
    class Liability {
        <<AggregateRoot>>
    }
    class InvestmentPortfolio {
        <<AggregateRoot>>
    }
    class FinancialGoal {
        <<AggregateRoot>>
    }
    class FinancialPlan {
        <<AggregateRoot>>
    }

    Family "1" *-- "1..n" Member : has
    Family "1" *-- "0..n" Invitation : issues
    Family "1" *-- "0..n" Wallet : holds
    Family "1" *-- "0..n" Category : defines
    Family "1" *-- "0..n" Budget : sets
    Family "1" *-- "0..n" Asset : owns
    Family "1" *-- "0..n" Liability : owes
    Family "1" *-- "0..n" InvestmentPortfolio : holds
    Family "1" *-- "0..n" FinancialGoal : pursues
    Family "1" *-- "0..n" FinancialPlan : prepares
    Family "1" *-- "0..n" DataImport : stages
    Family "1" *-- "0..n" TransactionDraft : drafts
    Family "1" *-- "0..n" FinancialInsight : receives

    Member "1" *-- "0..1" User : signs in as
    User "0..n" o-- "1" Role : assigned
    User "1" *-- "0..n" Notification : receives
    User "1" *-- "0..n" AssistantConversation : converses in

    Wallet "1" *-- "0..n" Transaction : records
    Wallet "1" *-- "0..n" RecurringTransaction : schedules
    InvestmentPortfolio "1" *-- "0..n" Investment : contains

    Transaction "0..n" o-- "1" Member : attributed to
    Transaction "0..n" o-- "0..1" Wallet : transfers to
    Transaction "0..n" o-- "0..1" Category : classified by
    Transaction "0..n" o-- "0..1" Asset : concerns
    Transaction "0..n" o-- "0..1" Liability : concerns
    Transaction "0..n" o-- "0..1" Investment : concerns
    Transaction "0..n" o-- "0..1" FinancialGoal : contributes to
    Transaction "0..n" o-- "0..1" RecurringTransaction : generated by

    Budget "0..n" o-- "1..n" Category : scoped by
    Category "0..n" o-- "0..1" Category : parent
    Liability "0..n" o-- "1..n" Member : responsible
    FinancialGoal "0..n" o-- "0..n" Wallet : earmarks
    FinancialGoal "0..n" o-- "0..n" Asset : earmarks
    FinancialGoal "0..n" o-- "0..n" InvestmentPortfolio : earmarks
    FinancialPlan "0..n" o-- "0..n" FinancialGoal : includes
    TransactionDraft "0..n" o-- "0..1" Transaction : confirmed as
    FinancialInsight "0..n" o-- "0..1" Member : about
```

> **Notation:**
> - `*--` Solid diamond (◆) — **Composition**: child cannot exist without parent (strict lifecycle — deleted when the parent is deleted).
> - `o--` Hollow diamond (◇) — **Aggregation**: child exists independently (loose reference, no cascade delete). The referencing side — whichever class holds the pointer/FK and needs to navigate to the other — is written first and carries the diamond, regardless of which side is "1" or "N"; this notation is about delete-cascade behavior, not classic whole-part containment.
>
> **Personal ownership (omitted from the diagram for readability):** every Wallet, Budget, Asset, InvestmentPortfolio, FinancialGoal, and FinancialPlan references **0..1 owner Member** — set for a personal resource, empty for a shared resource (§2.3, BR-25).
>
> **Aggregate Roots:** Family, User, Wallet, Category, Budget, Asset, Liability, InvestmentPortfolio, FinancialGoal, and FinancialPlan are the aggregate roots — each is the single entry point for its cluster of related entities, marked with `<<AggregateRoot>>` above. Family is the Tenant boundary: every other aggregate belongs to exactly one Family.

### 2.2 Domain Entity

| Entity | Description | Key Business Attributes | Ownership / Lifecycle |
|--------|-------------|-------------------------|-----------------------|
| Family | A Tenant: an independent group of Members who manage their finances together. Either a customer Family or the single Platform Family. | Name, kind (customer / platform), operational status (active / suspended / closed), reporting currency, exchange rates, creation date | Independent — Aggregate Root and Tenant boundary. A customer Family is created when a Visitor registers (BR-21) and deleted when the ADMIN closes it (BR-17); the Platform Family is predefined and permanent (BR-32) |
| Member | A person's participation in one Family. Holds the person's identity within the Family and keeps historical attribution after the person leaves. | Full name, joined date, status (active / removed), removal date | Part of Family — deleted when the Family is deleted; a removed Member is retained (status removed) so its history stays attributed (BR-23) |
| User | The sign-in account of an active Member. | Email (unique), email verification status, account status (pending verification / active), notification preferences, account creation date | Part of Member (0..1) — created when the Member is activated, deleted when the Member is removed or the Family is closed (BR-23, BR-17); Aggregate Root for sign-in and Notifications |
| Role | A predefined set of permissions assigned to Users: ADMIN, PARENT, or CHILD. | Code, name, permissions | Independent — predefined by the System; reused across Users; not created or deleted by any actor (§3.1) |
| Invitation | A PARENT's request for a person to join the Family as a new Member with an intended Role. | Invitee email, intended Role (PARENT / CHILD), inviting Member, status (pending / accepted / cancelled / expired), expiry date | Part of Family — deleted when the Family is deleted (BR-22) |
| Wallet | A named representation of a real-world source of money — cash, bank account, or e-wallet — that holds a current balance. Personal or shared. | Name, type (cash / bank / e-wallet), currency, current balance, default flag, owner Member (empty when shared) | Part of Family — deleted when the Family is deleted; a personal Wallet of a removed Member is retained (BR-23) |
| Transaction | A dated financial event recorded against a Wallet: income, expense, transfer between Wallets, or an activity involving an Asset, Liability, or Investment. | Type (income / expense / transfer / Asset activity / Liability activity / Investment activity), amount, date, note, responsible Member, Category (where applicable), destination Wallet (transfer), related Asset / Liability / Investment, linked FinancialGoal, change history | Part of Wallet — deleted when the Wallet is deleted |
| RecurringTransaction | A schedule that generates Transactions for a regular financial activity (e.g. salary, rent, subscription). | Template (type, amount, Category, note), frequency, start date, end date, next due date, status (active / stopped) | Part of Wallet — deleted when the Wallet is deleted; Transactions it already generated are kept |
| Category | A label used to classify Transactions and scope Budgets; may be organized hierarchically with a parent Category. Each Family maintains its own Category structure, seeded with predefined Categories. | Name, applicable type (income / expense / both), parent Category, predefined flag | Part of Family — deleted when the Family is deleted; persists independently of any Transaction or Budget that references it |
| Budget | A planned spending amount for one or more Categories within a time period. Personal or shared. | Name, period (monthly / quarterly / annually), planned amount, actual spending, remaining amount, owner Member (empty when shared) | Part of Family — deleted when the Family is deleted |
| Asset | Something of value the Family or a Member owns that is not already represented by a Wallet or an Investment — e.g. gold, real estate, a vehicle, a term deposit, a receivable. Personal or shared. | Name, type, owner Member (empty when shared), currency, acquisition date, acquisition value, current value, valuation history, maturity date (where applicable), status (held / disposed) | Part of Family — deleted when the Family is deleted |
| Liability | A financial obligation the Family or its Members owe — e.g. personal loan, mortgage, credit card debt. | Name, type, responsible Members, currency, original amount, outstanding amount, interest rate, repayment terms, next repayment date, status (open / settled) | Part of Family — deleted when the Family is deleted |
| InvestmentPortfolio | A container that groups Investments and measures their performance against a target allocation. Personal or shared. | Name, owner Member (empty when shared), currency, target asset allocation, total current value, Profit/Loss, XIRR | Part of Family — deleted when the Family is deleted |
| Investment | A single investment position inside an InvestmentPortfolio (e.g. a fund, stock, bond, or cryptocurrency). | Name, type, quantity (where applicable), acquisition cost, current value, valuation date, valuation history | Part of InvestmentPortfolio — deleted when the InvestmentPortfolio is deleted |
| FinancialGoal | A financial target (e.g. emergency fund, travel, children's education) with a target amount and time frame, funded by earmarking financial resources. Personal or shared. | Name, target amount, target date, earmarked resources and allocated amounts, current progress amount, achievement status (open / achieved / closed), owner Member (empty when shared) | Part of Family — deleted when the Family is deleted |
| FinancialPlan | A plan for a defined period describing expected income, expenses, savings, investments, debt repayments, and the FinancialGoals it supports, together with assumptions and alternative scenarios. Personal or shared. | Name, period, planned figures by kind, assumptions, scenarios, included FinancialGoals, owner Member (empty when shared) | Part of Family — deleted when the Family is deleted |
| Notification | A System-generated message that alerts a User to a relevant financial event (e.g. upcoming payment, Budget threshold, FinancialGoal milestone, Liability repayment due, a new proactive FinancialInsight). | Message content, notification type, related resource, read status, triggered date | Part of User — deleted when the User is deleted |
| DataImport | A batch of financial records read from an external file and staged for review before being incorporated. | Source file name, format, importing Member, staged records with validation and duplicate flags, status (pending review / confirmed / discarded), import date | Part of Family — deleted when the Family is deleted; confirmed records become ordinary Transactions (BR-30) |
| TransactionDraft | A proposed Transaction that the System extracted with AI from an unstructured input — a natural-language description, voice input, receipt image, or financial document — awaiting the User's review. Structured spreadsheet and statement files go through DataImport instead. | Input source and original content, extracted amount, date, description, and other details, suggested Category and Wallet, quality flags (potential duplicate / incomplete / inconsistent), drafting Member, status (pending review / confirmed / discarded), User feedback | Part of Family — deleted when the Family is deleted; a confirmed draft becomes an ordinary Transaction (BR-34) |
| FinancialInsight | An AI-generated observation or recommendation about a Member's or the Family's finances — e.g. a spending pattern, unusual activity, potential Budget overrun, financial risk, deviation from a FinancialPlan, or an opportunity to improve spending, savings, debt management, or wealth accumulation. | Type (pattern / anomaly / risk / plan deviation / opportunity), scope (one Member, or the whole Family), message, explanation, supporting financial information, fact vs estimate labels, severity, generated date, status (new / seen / dismissed), User feedback | Part of Family — deleted when the Family is deleted; never derived from data its audience may not see (BR-35) |
| AssistantConversation | A natural-language exchange between a User and the AI Financial Assistant, including any financial activities the Assistant prepared for the User to confirm. | Messages, answers with supporting information and fact vs estimate labels, prepared activities and their status (proposed / confirmed / rejected), start date | Part of User — private to that User and deleted with the User; confirmed activities become ordinary financial records (BR-34) |

> **Tip:** "Key Business Attributes" are the properties a domain expert would use to describe the
> entity — e.g., for *Customer Session*: `product viewed, signals captured, intent score`.
> Avoid DB column names here.

### 2.3 Entity Relationship and Cardinality

| Subject | Verb Phrase | Object | Type | Cardinality | Constraint |
|---------|-------------|--------|------|-------------|------------|
| Family | has | Member | Composition | 1 Family → 1..n Members | A Member belongs to exactly one Family; an active customer Family has at least one active PARENT Member (BR-20) |
| Family | issues | Invitation | Composition | 1 Family → 0..n Invitations | Accepting an Invitation creates a Member in the inviting Family, never a new Family (BR-21) |
| Family | holds / defines / sets / owns / owes / pursues / prepares | Wallet, Category, Budget, Asset, Liability, InvestmentPortfolio, FinancialGoal, FinancialPlan | Composition | 1 Family → 0..n of each | Every financial resource belongs to exactly one Family and is never visible to another Family (BR-24) |
| Family | stages | DataImport | Composition | 1 Family → 0..n DataImports | Staged records affect nothing until confirmed (BR-30) |
| Member | signs in as | User | Composition | 1 Member → 0..1 User | Exactly one User while the Member is active; none once the Member is removed (BR-23) |
| User | assigned | Role | Aggregation | 0..n Users → 1 Role | Each User has exactly one Role; ADMIN only in the Platform Family, PARENT or CHILD only in a customer Family (BR-18) |
| User | receives | Notification | Composition | 1 User → 0..n Notifications | Notifications are private to the User and deleted with the User |
| Wallet, Budget, Asset, InvestmentPortfolio, FinancialGoal, FinancialPlan | owned by | Member | Aggregation | 0..n resources → 0..1 Member | Set: personal resource of that Member; empty: shared resource of the Family. The owner MUST belong to the same Family (BR-25) |
| Liability | responsible | Member | Aggregation | 0..n Liabilities → 1..n Members | Responsible Members MUST belong to the same Family |
| Wallet | records | Transaction | Composition | 1 Wallet → 0..n Transactions | A Transaction belongs to exactly one Wallet (its source, or its destination for income) and is deleted with it (BR-03) |
| Wallet | schedules | RecurringTransaction | Composition | 1 Wallet → 0..n RecurringTransactions | Stopping or deleting a schedule does not delete Transactions it already generated |
| Transaction | attributed to | Member | Aggregation | 0..n Transactions → 1 Member | Attribution survives the Member's removal (BR-23) |
| Transaction | transfers to | Wallet | Aggregation | 0..n Transactions → 0..1 Wallet | Required for transfers; the destination is a different Wallet of the same Family (BR-03, BR-26) |
| Transaction | classified by | Category | Aggregation | 0..n Transactions → 0..1 Category | Applies to income and expense; deleting a Category leaves its Transactions uncategorized (BR-05) |
| Transaction | concerns | Asset / Liability / Investment | Aggregation | 0..n Transactions → 0..1 of each | Records acquisitions, disposals, borrowing, repayments, contributions, withdrawals, and returns (BR-26) |
| Transaction | contributes to | FinancialGoal | Aggregation | 0..n Transactions → 0..1 FinancialGoal | A contribution or withdrawal changes the Goal's allocated amount (BR-10) |
| Transaction | generated by | RecurringTransaction | Aggregation | 0..n Transactions → 0..1 RecurringTransaction | Generated Transactions are ordinary Transactions and can be edited individually |
| InvestmentPortfolio | contains | Investment | Composition | 1 InvestmentPortfolio → 0..n Investments | Investments are deleted with their InvestmentPortfolio (BR-11) |
| Budget | scoped by | Category | Aggregation | 0..n Budgets → 1..n Categories | Deleting a Category does not delete the Budget (BR-07) |
| Category | child of | Category | Aggregation | 0..n Categories → 0..1 parent Category | The parent MUST belong to the same Family (BR-06) |
| FinancialGoal | earmarks | Wallet / Asset / InvestmentPortfolio | Aggregation | 0..n FinancialGoals → 0..n resources | Earmarking never changes total Asset value; a resource's total earmarked amount cannot exceed its value (BR-28) |
| FinancialPlan | includes | FinancialGoal | Aggregation | 0..n FinancialPlans → 0..n FinancialGoals | Deleting a Plan does not affect its Goals |
| Family | drafts | TransactionDraft | Composition | 1 Family → 0..n TransactionDrafts | Visible to the Member who created it; affects nothing until confirmed (BR-34) |
| TransactionDraft | confirmed as | Transaction | Aggregation | 0..n TransactionDrafts → 0..1 Transaction | Set only once the User confirms the draft |
| Family | receives | FinancialInsight | Composition | 1 Family → 0..n FinancialInsights | Audience follows BR-35 |
| FinancialInsight | about | Member | Aggregation | 0..n FinancialInsights → 0..1 Member | Set: the insight concerns that Member's finances; empty: the insight concerns the whole Family (PARENTs only, BR-35) |
| User | converses in | AssistantConversation | Composition | 1 User → 0..n AssistantConversations | Private to the User; deleted with the User (BR-35) |

> **Type** must match the diagram notation. A Composition row means the child row in §2.1 uses `*--`.

### 2.4 Business Rules

> Business rules are invariants that the system must always enforce, regardless of which feature or
> user story triggers them. They are distinct from acceptance criteria (which are story-specific).
> Each rule here should be traceable to at least one AC in §7 or one FR in §3.

| Rule ID | Statement | Entities Involved | Enforced In |
|---------|-----------|-------------------|-------------|
| BR-01 | A Wallet MUST belong to exactly one Family and be either personal (owned by one Member of that Family) or shared (owned by the Family); it MUST NOT be moved to another Family. | Family, Member, Wallet | §3.5 |
| BR-02 | A Wallet MUST always have a name, a type (cash / bank / e-wallet), a currency, and a current balance. | Wallet | §3.5 |
| BR-03 | A Transaction MUST specify an amount greater than 0, a type, a date, a responsible Member, and exactly one Wallet; a transfer MUST also specify a destination Wallet that differs from the source and belongs to the same Family. | Transaction, Wallet, Member | §3.7 |
| BR-04 | Every entity a Transaction references — Category, destination Wallet, Asset, Liability, Investment, FinancialGoal, responsible Member — MUST belong to the same Family as the Transaction's Wallet. | Transaction, Wallet, Category, Asset, Liability, Investment, FinancialGoal, Member | §3.7, §3.6 |
| BR-05 | A Category MUST have a name and an applicable type (income / expense / both); deleting a Category MUST NOT delete the Transactions previously classified under it (they become uncategorized). | Category, Transaction | §3.6 |
| BR-06 | A Category's parent Category, if set, MUST belong to the same Family as the child Category — an entire Category tree MUST belong to a single Family. | Category, Family | §3.6 |
| BR-07 | A Budget MUST be scoped to one or more Categories of its Family, a period (monthly / quarterly / annually), and a planned amount greater than 0; it is personal or shared and is not bound to a Wallet. | Budget, Category | §3.8 |
| BR-08 | The System MUST compute a Budget's actual spending from expense Transactions in its Categories (including sub-Categories) within its period — only the owner Member's Transactions for a personal Budget, all the Family's Transactions for a shared Budget — and indicate whether spending is within or exceeding the planned amount. Transfers, Asset acquisitions, and loan principal repayments never count as spending (BR-26). | Budget, Transaction, Category | §3.8 |
| BR-09 | A FinancialGoal MUST have a target amount greater than 0 and a target date, and MUST belong to exactly one Family as a personal or shared Goal. | FinancialGoal, Family | §3.12 |
| BR-10 | A FinancialGoal's progress MUST equal the sum of the amounts allocated to it from its earmarked resources; a contribution Transaction linked to the Goal increases the allocated amount and a withdrawal decreases it. The Goal is achieved when progress reaches the target amount. | FinancialGoal, Transaction, Wallet, Asset, InvestmentPortfolio | §3.12 |
| BR-11 | Every Investment MUST belong to exactly one InvestmentPortfolio; a Family may hold any number of personal or shared InvestmentPortfolios. | Investment, InvestmentPortfolio | §3.11 |
| BR-12 | A Financial Report MUST be computed only from data of the requesting User's Family that the User is permitted to see (BR-25); a consolidated Family Report is available only to PARENTs. | Family, User, all financial entities | §3.19 |
| BR-13 | The Dashboard MUST display only data of the current User's Family that the User is permitted to see (BR-25); the consolidated Family view is available only to PARENTs. | Family, User, all financial entities | §3.20 |
| BR-14 | Deleting a FinancialGoal MUST NOT delete Transactions previously linked to it (they become unlinked) and MUST release all of its allocations from earmarked resources. | FinancialGoal, Transaction | §3.12, §7.12 |
| BR-15 | The current value of an Asset or Investment MUST be maintained manually by a User (no live market data feed, §1.6); every valuation update MUST be retained with its date so value changes can be tracked over time. | Asset, Investment | §3.9, §3.11 |
| BR-16 | While a customer Family is suspended, none of its Users can authenticate (§4.4.1), but all of its data MUST be preserved unchanged — suspension is an access control action only, not a data deletion. | Family, User | §3.3, §7.3 |
| BR-17 | A customer Family MUST be suspended before the ADMIN can close it; closing a Family MUST permanently delete the Family and everything it composes — Members, Users, Invitations, Wallets (with Transactions and RecurringTransactions), Categories, Budgets, Assets, Liabilities, InvestmentPortfolios (with Investments), FinancialGoals, FinancialPlans, DataImports, and Notifications (§2.3 Composition). | Family and all composed entities | §3.3, §7.3 |
| BR-18 | Each User MUST have exactly one Role. The ADMIN Role exists only in the Platform Family; Users of a customer Family hold PARENT or CHILD. | User, Role, Family | §3.1 |
| BR-19 | A User's email MUST be unique across the System, and a User MUST belong to exactly one Member of exactly one Family — a User cannot participate in more than one Family at a time. | User, Member, Family | §3.2, §3.4 |
| BR-20 | An active customer Family MUST always have at least one active Member whose User has the PARENT Role; removing a Member or changing a Role that would leave no PARENT MUST be rejected. | Family, Member, User, Role | §3.3, §3.4 |
| BR-21 | A User account MUST NOT be activated until its email address is verified. Activating a self-registered account MUST create a new customer Family whose single Member's User has the PARENT Role; activating through an accepted Invitation MUST create a Member in the inviting Family with the Invitation's intended Role and MUST NOT create a new Family. | User, Member, Family, Invitation | §3.2, §3.3, §3.4 |
| BR-22 | An Invitation MUST expire after a defined validity period; a cancelled or expired Invitation cannot be accepted; an Invitation MUST NOT be issued to an email that already belongs to a User. | Invitation, User | §3.4 |
| BR-23 | Removing a Member MUST delete its User (revoking access immediately) but MUST retain the Member record with status removed. All Transactions and other historical records keep their attribution to the removed Member; the removed Member's personal resources are retained within the Family and become manageable by the Family's PARENTs. | Member, User, Transaction, personal resources | §3.2, §3.4 |
| BR-24 | No User may access data belonging to another Family. The ADMIN may see only a customer Family's operational information (name, status, number of Members, creation date) and its Users' account information (full name, email, Role, account status), and never its financial information. The Platform Family MUST NOT hold financial data. | Family, User, all financial entities | §3.3, §4.4.2 |
| BR-25 | Financial access within a Family: a **personal** resource is viewed and managed by its owner Member, and PARENTs may also view (not manage) a CHILD Member's personal resources; a PARENT's personal resources are visible only to that PARENT. A **shared** resource is viewed by all active Members and managed by PARENTs; CHILDs may additionally record Transactions against shared Wallets. | Member, Role, all financial entities | §3.1, §3.5–§3.20 |
| BR-26 | Only income and expense Transactions count as income or expense. A transfer between Wallets, an Asset acquisition or disposal (other than its gain or loss), borrowing, a loan principal repayment, and an Investment contribution or withdrawal MUST NOT be recognized as income or expense. An interest payment is an expense; a realized Investment return is income. | Transaction, Asset, Liability, Investment | §3.7, §3.19 |
| BR-27 | Net Worth MUST equal total Assets minus total Liabilities, where total Assets = Wallet balances + Investment current values + Asset current values, and total Liabilities = outstanding Liability amounts. Each resource MUST be counted exactly once — shared resources once per Family, and internal transfers never. | Wallet, Investment, Asset, Liability | §3.9, §3.10, §3.19 |
| BR-28 | Earmarking a resource for a FinancialGoal MUST NOT change total Asset value or Net Worth, and the total amount earmarked from one resource across all FinancialGoals MUST NOT exceed that resource's current value. | FinancialGoal, Wallet, Asset, InvestmentPortfolio | §3.12 |
| BR-29 | Consolidated figures MUST be expressed in the Family's reporting currency, converting other currencies with the exchange rates the Family maintains; an amount whose currency has no rate MUST be flagged and left out of the total rather than converted at an assumed rate. | Family, all monetary entities | §3.19 |
| BR-30 | Imported records MUST NOT affect any balance or report until a User confirms them; invalid records MUST be rejected with a reason, and records that match an existing Transaction (same Wallet, date, amount, and type) MUST be flagged as potential duplicates for the User to keep or skip. | DataImport, Transaction | §3.15 |
| BR-31 | Creating, editing, or deleting a Transaction MUST update the affected Wallet balances and every derived figure (Budget spending, FinancialGoal progress, Liability outstanding amount, Investment cost); every edit or deletion MUST be recorded in the Transaction's change history with the responsible Member and time. | Transaction, Wallet, Budget, FinancialGoal, Liability, Investment | §3.7 |
| BR-32 | The System MUST contain exactly one Platform Family, created at first-time setup with one Platform Member whose User has the ADMIN Role. The Platform Family cannot be suspended, closed, or invited into, and is never shown as a customer Family. | Family, Member, User, Role | §3.3 |
| BR-33 | A Liability's outstanding amount MUST change only through borrowing, principal repayments, and adjustments, and MUST NOT go below 0; a Liability whose outstanding amount reaches 0 is settled. | Liability, Transaction | §3.10 |
| BR-34 | AI-generated financial information — TransactionDrafts and financial activities prepared by the AI Financial Assistant — MUST NOT create, modify, or delete any financial record until the User explicitly confirms it, and the User MUST be able to correct it before confirming. A confirmed record is an ordinary record subject to every other rule (e.g. BR-03, BR-04, BR-25), and potential duplicates MUST be flagged as in BR-30. | TransactionDraft, AssistantConversation, Transaction, all financial entities | §3.16, §3.18 |
| BR-35 | AI processing, analysis, and answers MUST use only data the requesting User is permitted to see (BR-24, BR-25). A FinancialInsight about a Member is shown only to that Member and, for a CHILD, to the Family's PARENTs; a Family-wide FinancialInsight is shown only to PARENTs; an AssistantConversation is visible only to its User. | FinancialInsight, AssistantConversation, User, Member | §3.17, §3.18 |
| BR-36 | Every FinancialInsight and AI Financial Assistant answer MUST include an understandable explanation and the supporting financial information it relies on, and MUST label each figure as a recorded fact or as an estimate, assumption, forecast, or recommendation. When the available information is insufficient for a reliable answer, the System MUST say so instead of answering. | FinancialInsight, AssistantConversation | §3.17, §3.18 |
| BR-37 | User feedback on suggestions and insights MAY improve future suggestions and insights only for that User's own Family; one Family's data or feedback MUST NOT influence the suggestions or insights of another Family (BR-24). | TransactionDraft, FinancialInsight, Family | §3.16, §3.17 |

---

## 3. Functional Requirements (FR)

> Each FR subsection describes **what** the System must do in business terms. Include a **Rationale** to explain **why** — the business driver, user need, or risk the requirement addresses. Implementation details belong in the SDS.

The System shall support both individual and family financial management through a unified multi-tenant business model, in which each Family represents an independent Tenant.

An Individual shall be considered a Family containing a single Member whose User has the PARENT Role.

### 3.1 Role Management

**Rationale:** Different Users have different responsibilities and access permissions within the System. Roles ensure that Users can perform only authorized activities.

The System shall provide three predefined Roles:

- **ADMIN:** Responsible for managing the FFM platform.
- **PARENT:** Responsible for managing a Family, its Members, and its financial activities.
- **CHILD:** Responsible for participating in authorized financial activities within a Family.

Each Role shall define the permissions applicable to its assigned Users.

Each User shall be assigned exactly one Role.

Roles shall exist independently of Users and shall be reusable across multiple Users.

The System shall restrict access to functionalities and financial information according to the User's Role, Family membership, and applicable financial access permissions (BR-18, BR-24, BR-25).

### 3.2 User Management

**Rationale:** Users need individual accounts to securely access the System, perform authorized activities, and maintain accountability for their actions.

The System shall allow Users to register an FFM account using a unique email address.

The System shall require Users to verify their email addresses before activating their accounts.

The System shall allow Users to authenticate, sign out, manage their account information, and recover access to their accounts.

Each User shall belong to exactly one Member and shall be assigned exactly one Role.

The lifecycle of a User shall depend on the lifecycle of its associated Member. When a Member is removed, the associated User account shall also be deleted, and its access to the System shall be revoked.

### 3.3 Family Management

**Rationale:** Families need independent financial management environments to organize their financial resources, activities, and Members while maintaining privacy and separation from other Families.

The System shall allow the creation and management of independent Families, each representing a Tenant within the System.

An Individual shall be represented as a Family containing a single Member whose User has the PARENT Role.

When a User independently registers and activates an FFM account, the System shall establish a new Family containing a Member whose associated User has the PARENT Role.

Each active customer Family shall contain at least one Member whose User has the PARENT Role.

Families shall exist independently of one another and shall not contain other Families.

Each Family shall maintain its own Members, financial resources, financial activities, and financial management information.

The System shall prevent unauthorized access to financial information across Family boundaries.

The System shall initially contain one predefined Platform Family, one Platform Member belonging to the Platform Family, and one Platform User belonging to the Platform Member with the ADMIN Role.

The Platform Family shall be reserved for System administration and shall not operate as a customer Family.

The System shall allow the ADMIN User to manage customer Families and their operational status.

### 3.4 Member Management

**Rationale:** Family Members need to participate in collaborative financial management according to their responsibilities while maintaining accountability for their financial activities.

The System shall allow authorized PARENT Users to invite new Members to their Family by email and specify the intended Role (PARENT or CHILD).

The System shall require invited Members to accept their invitations and verify their email addresses before activating their User accounts.

Upon successful acceptance of an invitation, the System shall establish a new Member and its associated User within the inviting Family without creating a new Family.

Each Member shall belong exclusively to one Family and shall have exactly one associated User account.

The System shall prevent a User from simultaneously participating in multiple Families.

The System shall allow authorized PARENT Users to manage and remove Members from their Family.

The System shall prevent the removal of a Member if doing so would leave an active customer Family without a PARENT.

When a Member is removed from a Family, the associated User account shall also be deleted.

Historical financial records and their historical attribution to the removed Member shall be preserved within the Family, subject to applicable access permissions. The removed Member's personal financial resources shall remain within the Family and become manageable by the Family's PARENTs (BR-23).

The System shall support the management of pending Family invitations, including cancellation and expiration.

### 3.5 Wallet Management

**Rationale:** Users need a way to represent and track different sources of money so that all financial activities can be properly organized and traced back to a specific account or fund.

The System shall allow authorized Users to create and manage one or more Wallets representing different sources of money (e.g. cash, bank account, e-wallet).

Each Wallet shall include basic information such as Wallet name, type, currency, and current balance.

The System shall support both personal and shared Wallets within a Family.

Wallets shall be used as the main source or destination for monetary Transactions.

The System shall allow authorized Users to monitor Wallet balances and associated financial activities.

The System shall restrict access to personal and shared Wallets according to applicable financial access permissions.

### 3.6 Category Management

**Rationale:** Categories enable Users to classify and group Transactions meaningfully, which is essential for budgeting and financial reporting.

The System shall allow Users to classify Transactions into predefined or User-defined Categories (e.g. Study, Food, Rent, Salary, Investment).

The System shall support Categories and Subcategories to enable hierarchical classification of financial activities.

Each Family shall be able to maintain its own Category structure.

Categories shall be used to organize Transactions and support budgeting and financial reporting.

### 3.7 Transaction Management

**Rationale:** Recording financial Transactions is the core activity of financial management, enabling Users to understand where money comes from, where it goes, and how it moves between financial resources.

The System shall allow authorized Users to record financial Transactions, including income, expenses, transfers, and financial activities involving Assets, Liabilities, and Investments.

Each Transaction shall include relevant information such as amount, Transaction type, date, associated Wallet or Wallets, Category where applicable, and the responsible Member.

The System shall allow Users to record transfers between Wallets without incorrectly recognizing such transfers as income or expenses.

The System shall distinguish income and expenses from other financial activities, such as Asset acquisitions, borrowing, and loan principal repayments.

The System shall support recurring Transactions representing regular financial activities (e.g. salary, rent, subscriptions).

Authorized Users shall be able to view, edit, and delete Transactions.

The System shall reflect Transaction changes in the associated Wallet balances and related financial information.

The System shall maintain a history of significant Transaction changes and their responsible Members.

### 3.8 Budget Tracking

**Rationale:** Budgets allow Users and Families to set spending limits, helping them stay within financial plans and identify overspending.

The System shall allow authorized Users to define personal or shared Budgets for specific Categories within a defined period (e.g. monthly, quarterly, annually).

Each Budget shall include a planned spending amount, applicable Category, and time period.

The System shall track actual spending against the defined Budget and indicate whether spending is within or exceeding the Budget.

The System shall allow authorized Users to monitor individual and consolidated Family Budget performance.

### 3.9 Asset Management

**Rationale:** Users and Families need to understand what they own and how the value of their Assets changes over time to effectively monitor their financial position and wealth accumulation.

The System shall allow authorized Users to record and manage personal and shared Assets within their Family.

Assets may include cash, bank deposits, gold, real estate, securities, cryptocurrencies, receivables, and other valuable possessions.

Each Asset shall include relevant information such as Asset name, type, ownership, acquisition value, and current value.

The System shall allow Users to update Asset valuations and track changes in Asset value over time.

The System shall allow Users to record Asset-related financial activities, including acquisitions, disposals, and valuation adjustments.

The System shall recognize financial resources represented by Wallets and Investments as Assets where applicable, without double-counting their values (BR-27).

The System shall provide information about total Asset value and Asset allocation for individuals and Families, subject to applicable financial access permissions.

### 3.10 Liability Management

**Rationale:** Users and Families need to understand and manage their financial obligations to maintain financial stability and accurately assess their Net Worth.

The System shall allow authorized Users to record and manage personal and shared Liabilities within their Family.

Liabilities may include personal loans, mortgages, credit card debt, and other outstanding financial obligations.

Each Liability shall include relevant information such as Liability name, type, responsible Members, original amount, outstanding amount, interest rate, and repayment terms where applicable.

The System shall allow Users to record Liability-related financial activities, including borrowing, principal repayments, interest payments, and adjustments.

The System shall track outstanding Liabilities and applicable repayment obligations.

The System shall provide information about total Liabilities for individuals and Families, subject to applicable financial access permissions.

### 3.11 Investment Management

**Rationale:** Users and Families with investment activities need a way to monitor their investment holdings, asset allocation, and investment performance alongside their other financial data.

The System shall allow authorized Users to create and manage personal or shared InvestmentPortfolios.

The System shall allow Users to record and track Investments within InvestmentPortfolios.

Investments may include relevant information such as Investment name, type, acquisition cost, quantity where applicable, and current value.

The System shall allow Users to record investment-related financial activities, including contributions, withdrawals, acquisitions, disposals, and investment returns.

The System shall allow Users to define target asset allocations and compare them against actual asset allocations.

The System shall provide information about InvestmentPortfolio performance, including Profit/Loss and investment returns (e.g. XIRR).

The System shall allow Users to determine the financial adjustments required to achieve their target asset allocations.

The purpose is to support investment monitoring and wealth accumulation rather than detailed trading or investment transaction execution.

### 3.12 Goal Tracking

**Rationale:** FinancialGoals give Users and Families concrete financial targets, providing motivation and a measurable sense of progress toward their financial objectives.

The System shall allow authorized Users to define personal or shared FinancialGoals (e.g. emergency fund, travel, children's education, major purchases, or financial freedom).

Each FinancialGoal shall include a target amount and a target time frame.

The System shall allow Users to allocate financial resources toward FinancialGoals and record contributions or withdrawals.

The System shall track progress toward each FinancialGoal based on its associated financial resources and recorded financial activities.

The System shall ensure that allocating existing financial resources toward FinancialGoals does not incorrectly increase total Asset value.

The System shall indicate the achievement status of each FinancialGoal.

### 3.13 Financial Planning

**Rationale:** Users and Families need to plan their future financial activities and assess their ability to achieve short-term and long-term financial objectives.

The System shall allow authorized Users to create and manage personal or shared FinancialPlans for defined time periods.

FinancialPlans may include expected income, expenses, savings, investments, debt repayments, and FinancialGoals.

The System shall allow Users to compare planned financial activities against actual financial results.

The System shall allow Users to estimate their future financial position based on defined financial assumptions.

The System shall allow Users to evaluate alternative financial scenarios and their potential impact on their future financial position and FinancialGoals.

### 3.14 Financial Notification

**Rationale:** Timely Notifications help Users and Families manage financial obligations, monitor financial progress, and respond to important financial events.

The System shall notify authorized Users, in-app, of relevant financial events, including upcoming payments, recurring Transactions, Budget thresholds, FinancialGoal milestones, Asset maturity dates, and Liability repayment obligations.

The System shall support Notifications for both personal and shared financial activities.

The System shall allow Users to manage their financial Notification preferences.

Financial Notifications shall respect the User's Role, Family membership, and applicable financial access permissions.

### 3.15 Financial Data Import & Export

**Rationale:** Users and Families need to transfer financial information between the System and external tools to reduce manual data entry, facilitate financial analysis, and maintain control over their financial data.

The System shall allow authorized Users to import supported financial data from external sources (e.g. spreadsheets and transaction statements).

The System shall validate imported financial data and identify invalid or potentially duplicated financial records.

The System shall allow authorized Users to review imported financial information before incorporating it into existing financial records.

The System shall allow authorized Users to export financial data and Financial Reports in supported formats.

Financial data import and export shall respect Family boundaries and applicable financial access permissions.

### 3.16 Intelligent Financial Data Processing

**Rationale:** Manual financial data entry is time-consuming and error-prone. Intelligent financial data processing helps Users reduce repetitive operations and improve the accuracy and completeness of financial records.

The System shall assist authorized Users in recording financial information from different input sources, including natural language descriptions, voice input, receipt images, and financial documents.

The System shall extract relevant financial information, such as Transaction amount, date, description, and other available Transaction details, from supported input sources.

The System shall suggest appropriate Transaction Categories and Wallets based on available financial information and historical financial activities.

The System shall identify potentially duplicated, incomplete, or inconsistent financial records.

The System shall allow Users to review, correct, and confirm AI-generated financial information before it is incorporated into their financial records.

The System shall allow Users to provide feedback on suggested financial information to improve the relevance of future suggestions.

### 3.17 Intelligent Financial Analysis

**Rationale:** Users and Families may not have sufficient time or financial expertise to continuously analyze their financial information. Intelligent financial analysis helps them identify meaningful patterns, financial risks, and opportunities to improve their financial management.

The System shall analyze authorized financial information to identify spending patterns, financial trends, and significant changes in financial position.

The System shall identify unusual financial activities, potential Budget overruns, financial risks, and deviations from established FinancialPlans.

The System shall provide personalized financial insights based on the financial situation, historical financial activities, and FinancialGoals of individuals and Families.

The System shall assist Users in identifying opportunities to improve spending efficiency, savings, debt management, and wealth accumulation.

The System shall provide proactive financial insights and recommendations when significant financial events or potential financial problems are identified.

The System shall provide understandable explanations and relevant supporting financial information for its generated insights and recommendations.

Financial analysis shall respect Family boundaries, User Roles, and applicable financial access permissions.

### 3.18 AI Financial Assistant

**Rationale:** Users and Families need an intuitive way to access financial information, understand their financial situation, and evaluate financial decisions without requiring extensive financial expertise or navigating multiple System functionalities.

The System shall provide an AI Financial Assistant that allows Users to interact with their authorized financial information using natural language.

The AI Financial Assistant shall allow Users to ask questions about their financial activities, Wallets, Budgets, Assets, Liabilities, Investments, FinancialGoals, and FinancialPlans.

The AI Financial Assistant shall provide understandable answers, financial summaries, explanations, and relevant supporting financial information.

The AI Financial Assistant shall assist Users in evaluating financial scenarios, assessing FinancialGoal feasibility, and understanding the potential consequences of financial decisions.

The AI Financial Assistant shall allow Users to express financial management intentions using natural language and assist them in preparing corresponding financial activities for confirmation.

The System shall require explicit User confirmation before the AI Financial Assistant creates, modifies, or deletes financial records.

The AI Financial Assistant shall distinguish recorded financial facts from estimates, assumptions, forecasts, and recommendations.

The AI Financial Assistant shall inform Users when available financial information is insufficient to provide a reliable answer.

The AI Financial Assistant shall respect Family boundaries, User Roles, and applicable financial access permissions.

The purpose of the AI Financial Assistant is to support financial understanding and decision-making rather than autonomously make financial decisions or execute external financial transactions on behalf of Users.

### 3.19 Financial Reporting

**Rationale:** Financial Reports help Users and Families understand their financial behavior, financial position, and wealth accumulation over time, enabling better decision-making based on historical data.

The System shall provide Financial Reports covering income, expenses, cash flow, Wallet balances, Budget performance, Assets, Liabilities, Net Worth, Investment performance, and FinancialGoal progress where applicable.

The System shall allow authorized Users to generate Financial Reports for specific time periods and financial scopes.

The System shall support both individual and consolidated Family Financial Reports, subject to applicable financial access permissions.

The System shall determine Net Worth based on the difference between total Assets and total Liabilities.

The System shall support consolidated financial reporting across different currencies using a designated reporting currency and exchange rates maintained by the Family (BR-29).

The System shall avoid double-counting financial resources, shared financial resources, and internal transfers when generating consolidated Financial Reports.

The System shall support the analysis of financial trends and changes in financial position over time.

### 3.20 Dashboard

**Rationale:** A Dashboard gives Users an at-a-glance view of their financial health, reducing the need to navigate through multiple sections for essential information.

The System shall provide a Dashboard that presents key financial information in a clear and easy-to-understand format.

The Dashboard shall present relevant financial indicators, including:

- Wallet balances.
- Recent Transactions.
- Total Income and Expenses.
- Net Cash Flow.
- Budget status.
- Total Assets.
- Total Liabilities.
- Net Worth.
- Asset Allocation.
- Investment performance.
- FinancialGoal progress.

The System shall allow authorized Users to view their individual financial position and the consolidated financial position of their Family.

The Dashboard shall present financial information appropriate to the User's Role and applicable financial access permissions.

---

## 4. Non-Functional Requirements (NFR)

> Each NFR must carry a **measurable target** — a concrete number or threshold verifiable in testing. Prose descriptions without targets will be rejected at review.

### 4.1 Performance

| Metric | Target |
|--------|--------|
| Basic operations (viewing Wallets, adding Transactions, viewing Reports) | Performed smoothly without noticeable delay under normal usage conditions |
| Consolidated Family Reports and Dashboard | {Target response time for a Family of up to {N} Members and {N} Transactions} |

The System shall respond to User actions within an acceptable time under normal usage conditions.

### 4.2 Availability

| Environment | Uptime target |
|-------------|---------------|
| Production | 99% (excluding planned maintenance) |
| Staging / test | {X%} |

### 4.3 Scalability

| Dimension | POC target | MVP target | Production target |
|-----------|-----------|-----------|------------------|
| Concurrent sessions | {N} | {N} | {N} |
| Customer Families (Tenants) | {N} | {N} | {N} |

The System shall be designed in a way that allows future expansion of features, Families, and Users.
New modules such as advanced reporting or investment analytics should be added without major changes to existing functionality.
Adding a new Family shall not require any change to the deployment or configuration of the System.

### 4.4 Security

#### 4.4.1 Authentication

The System shall protect financial data from unauthorized access through User authentication.
Only Users whose email address is verified (BR-21) and whose Family is active (BR-16) shall be able to authenticate.
Account recovery shall require proof of control of the account's verified email address.

#### 4.4.2 Authorization

The System shall enforce Tenant isolation so that no User can access data belonging to another Family (BR-24).
Within a Family, the System shall enforce the Role-based and personal/shared access rules of BR-25.
The ADMIN shall have no access to any customer Family's financial information (BR-24).

### 4.5 Privacy

- The System shall ensure that personal and financial data of Users and Families are not shared or exposed without explicit consent, including to the ADMIN (BR-24).
- Data of a closed Family shall be permanently deleted (BR-17).
- Financial data sent to an external AI service (§8.1) shall be limited to what the request needs and the requesting User may see (BR-35), and the provider shall not retain it or use it to train models.
- **Data Residency:** {Specify the geographic region(s) where personal data must be stored/processed.}

### 4.6 Reliability

| Failure scenario | Expected system behaviour |
|------------------|--------------------------|
| Application restart | User data remains consistent and accurate |
| Temporary unavailability | User data remains consistent and accurate upon restoration |
| Email delivery service unavailable | Registration, invitation, and recovery requests are accepted and the email is delivered once the service recovers; no account is activated without verification (BR-21) |
| Import interrupted mid-way | No partially imported records affect balances or reports (BR-30) |
| AI service unavailable or returns an unreliable result | AI features report that they are unavailable or that the information is insufficient (BR-36); no financial record changes without User confirmation (BR-34); every other Feature keeps working |

The System shall operate reliably during normal usage and handle common User actions without unexpected failures.

---

## 5. User Experience Requirements (UXR)

### 5.1 Clarity

The System shall present information in a clear manner.
Users should be able to understand their financial situation at a glance without needing explanations or instructions.
Users should always be able to tell whether a resource is personal or shared, and whether a figure is individual or consolidated for the Family.

### 5.2 Fast Onboarding

The System shall allow new Users to start using core features quickly.
A first-time User should be able to register, verify their email, create a Wallet, and record the first Transaction within a few minutes.
An invited Member should be able to accept an invitation and start using the Family's shared resources without further setup.

### 5.3 Immediate Feedback

The System shall provide clear and immediate feedback for User actions.
After adding or editing data, Users should instantly see updated balances, budgets, Net Worth, or progress indicators.

---

## 6. Business Flows

> These flows describe end-to-end journeys at a business level. Each named flow should include its happy path, alternative paths, and failure/negative cases.

### 6.1 Main Business Flow — End-to-End Family Journey

This flow describes the typical end-to-end journey through the FFM system, from platform setup through the five financial management activities of §1.2.1. It touches every supporting flow at least once; each step names the supporting flow (§6.2–§6.18) that elaborates it. In the example, Family F1 has Member M1 (PARENT) and Member M2 (CHILD). An Individual follows the same flow alone: they skip step 7 and perform M2's steps themselves.

**Platform setup and onboarding**

1. At first-time platform setup, the System is initialized with the Platform Family, its Platform Member, and the Platform User with the ADMIN Role (BR-32; RUNBOOK).
2. A Visitor registers an FFM account with a unique email address (§6.2).
3. The Visitor verifies the email address; the System activates the account and creates a new customer Family F1 whose single Member M1 has the PARENT Role, seeded with predefined Categories (BR-21) (§6.2).
4. The ADMIN logs in, lists and searches customer Families and User accounts, and views F1's operational status without seeing any of its financial information (BR-24) (§6.4).
5. M1 logs into the System (§6.2).
6. M1 sets the Family's reporting currency and maintains exchange rates (§6.3).
7. M1 invites another family member as a CHILD; the invitee accepts the invitation and verifies their email, becoming Member M2 of F1 (BR-22) (§6.3).

**Financial Tracking — where does our money go?**

8. M1 creates a shared Wallet W1 (e.g. Family Bank Account) and M2 creates a personal Wallet W2 (e.g. Pocket Money) (BR-25) (§6.5).
9. M1 adds a Subcategory "Groceries" under the predefined Category "Food" (§6.6).
10. M1 imports last month's bank statement into W1, reviews the records the System flags as invalid or duplicate, and confirms the import (BR-30) (§6.14).
11. M1 records an income Transaction T1 (e.g. Salary) into W1 and sets up a RecurringTransaction for the monthly rent (§6.7).
12. M2 photographs a grocery receipt; the System drafts an expense Transaction T2 from W1 with a suggested Category "Groceries"; M2 corrects the amount and confirms the draft (BR-34) (§6.15).
13. M1 transfers money from W1 to W2 (§6.7).

**Financial Control — are we managing our money effectively?**

14. M1 defines a shared Budget B1 for Category "Food" (§6.8).
15. When spending against B1 reaches its threshold, the System notifies the Members; they view the Notification and the status of B1 (§6.13, §6.8).

**Wealth Management — how much wealth have we accumulated?**

16. M1 records the Family apartment as a shared Asset and its mortgage as a shared Liability, then records a monthly mortgage repayment from W1 (BR-33) (§6.9).
17. M1 creates a shared InvestmentPortfolio with a target asset allocation, adds an Investment, records a contribution from W1, and reviews the portfolio's performance (§6.10).

**Financial Planning — are we prepared for our future?**

18. M1 creates a shared FinancialGoal "Travel" with a target amount and date and earmarks part of W1 for it, then records a contribution to the Goal; the System updates the Goal's progress (BR-10, BR-28) (§6.11).
19. M1 creates a FinancialPlan for the year that includes the "Travel" Goal and projects the Family's future financial position (§6.12).

**Financial Intelligence — what should we know, and what can we do better?**

20. The System detects that "Food" spending is trending above B1 and generates a FinancialInsight; M1 views its explanation and supporting information (BR-35, BR-36) (§6.16).
21. M2 asks the AI Financial Assistant how much they can still spend this month; M1 asks it to put a fixed amount into the "Travel" Goal every month, and the Assistant prepares the activity for M1 to confirm (BR-34) (§6.17).

**Review and close**

22. M1 views the consolidated Family Dashboard, including Net Worth, opens a Financial Report, and exports it (§6.18, §6.14).
23. The Members and the ADMIN log out of the System (§6.2).

### 6.2 Supporting BF — Account Access and Recovery

This flow describes how a person gets and keeps access to the System.

1. A Visitor registers an account and verifies the email address; an unverified account cannot sign in (BR-21).
2. The User logs in and logs out.
3. A User who has lost access requests account recovery and regains access via the verified email address.
4. The User views and updates their own profile and changes their password.

### 6.3 Supporting BF — Family and Member Management

This flow describes how a PARENT manages the Family and its Members.

1. The PARENT views the Family and updates its settings, including reporting currency, and maintains exchange rates.
2. The PARENT invites a person by email with an intended Role; the invitation expires if not accepted in time (BR-22).
3. The invitee accepts the invitation and verifies their email.
4. The PARENT lists Members and pending invitations, views a Member, and cancels an invitation that is no longer wanted.
5. The PARENT changes a Member's Role; a change that would leave the Family without a PARENT is rejected (BR-20).
6. The PARENT removes a Member; the Member's User is deleted while history and personal resources are preserved (BR-23); a removal that would leave the Family without a PARENT is rejected (BR-20).

### 6.4 Supporting BF — Platform Administration

This flow describes how the ADMIN operates the platform. The ADMIN never sees a customer Family's financial information (BR-24).

1. The ADMIN lists customer Families with their operational information and searches for a Family by name or status.
2. The ADMIN lists User accounts with their Family, Role, and account status (e.g. to locate a Family from a support request) (BR-24).
3. The ADMIN views a customer Family's operational details.
4. The ADMIN suspends a Family (e.g. for abuse or at the Family's request); its Users can no longer log in (BR-16).
5. The ADMIN reactivates a suspended Family.
6. The ADMIN closes a suspended Family, permanently deleting its data (BR-17).

### 6.5 Supporting BF — Wallet Management

This flow describes how Users manage Wallets as sources of money.

1. The User views the list of Wallets they may see — their own personal Wallets and the Family's shared Wallets (BR-25).
2. The User selects a Wallet W1 to view details.
3. The User updates a Wallet or sets it as default if needed.
4. The User deletes a Wallet that is no longer used.

### 6.6 Supporting BF — Category Management

This flow describes how a Family maintains its Category structure.

1. The User views the Family's Categories, including predefined Categories and Subcategories.
2. The User selects a Category C1 to view details.
3. A PARENT creates, updates, or deletes a Category if needed.

### 6.7 Supporting BF — Transaction Management

This flow describes how Users record financial activities.

1. The User records an income or expense Transaction or a transfer between Wallets.
2. The User sets up a RecurringTransaction for a regular activity; the System generates its Transactions when due and notifies the User. The User lists, updates, or deletes schedules; deleting a schedule keeps the Transactions it already generated.
3. The User views and searches the list of Transactions and views details of a Transaction.
4. The User updates or deletes a Transaction; the System updates balances and derived figures (BR-31).
5. The User views the change history of a Transaction.
6. Activities involving Assets, Liabilities, and Investments are recorded from those Features and appear in the Transaction list.

### 6.8 Supporting BF — Budget Management

This flow describes how Users plan and monitor Budgets.

1. The User views the list of personal and shared Budgets.
2. The User views detailed Budget status and remaining amount.
3. The User updates a Budget if needed.
4. The User deletes a Budget when it is no longer required.
5. A PARENT reviews consolidated Family Budget performance.

### 6.9 Supporting BF — Asset and Liability Management

This flow describes how Users track what they own and what they owe.

1. The User records an Asset (e.g. gold, an apartment) with its acquisition value and views Assets.
2. The User updates an Asset's valuation as its value changes (BR-15) and records acquisitions and disposals.
3. The User records a Liability (e.g. a mortgage) with its terms and views Liabilities.
4. The User records repayments and other Liability activities; the System reduces the outstanding amount and marks the Liability settled at 0 (BR-33).
5. The User updates an Asset's or a Liability's details if needed, and deletes one recorded by mistake.
6. The System notifies the User of upcoming repayments and Asset maturity dates.

### 6.10 Supporting BF — Investment Management

This flow describes how Users monitor Investments. A Family may hold several personal or shared InvestmentPortfolios (BR-11).

1. The User creates an InvestmentPortfolio and defines its target asset allocation.
2. The User adds Investments and records contributions, acquisitions, disposals, withdrawals, and returns.
3. The User views an Investment and updates its current value (BR-15).
4. The User lists and views InvestmentPortfolios and their performance, including Profit/Loss and XIRR.
5. The User reviews the adjustments required to reach the target allocation.
6. The User deletes an Investment or an InvestmentPortfolio that is no longer held.

### 6.11 Supporting BF — Goal Management

This flow describes how Users manage FinancialGoals.

1. The User creates a personal or shared FinancialGoal with a target amount and time frame.
2. The User earmarks financial resources for the Goal (BR-28) and records contributions or withdrawals (BR-10).
3. The User views Goal progress and achievement status.
4. The User updates the Goal if needed.
5. The User closes the Goal when completed.
6. The User deletes a Goal that is no longer needed (BR-14).

### 6.12 Supporting BF — Financial Planning

This flow describes how Users plan their financial future.

1. The User creates a FinancialPlan for a period with expected income, expenses, savings, investments, debt repayments, and included FinancialGoals.
2. The User lists and views FinancialPlans and compares a plan against actual results.
3. The User projects the future financial position from defined assumptions.
4. The User compares alternative scenarios and their impact on the future position and FinancialGoals.
5. The User updates or deletes the plan.

### 6.13 Supporting BF — Notification Handling

This flow describes how the System communicates important events.

1. The User sets Notification preferences.
2. The User views the list of Notifications.
3. The User views a Notification.
4. The User marks a Notification as read or unread, or dismisses it.

### 6.14 Supporting BF — Data Import and Export

This flow describes how Users move financial data in and out of the System.

1. The User uploads a supported file (e.g. a spreadsheet or transaction statement) for a Wallet.
2. The System validates the records and flags invalid records and potential duplicates (BR-30).
3. The User reviews the staged records, chooses which to keep, and confirms or discards the import.
4. The User exports financial data or a Financial Report in a supported format.

### 6.15 Supporting BF — AI Data Capture

This flow describes how Users record financial information with AI assistance instead of typing every field.

1. The User describes a Transaction in natural language or by voice, photographs a receipt, or uploads a financial document.
2. The System extracts the amount, date, description, and other available details, suggests a Category and Wallet from the Family's history, and flags potential duplicates and incomplete or inconsistent records (BR-30, BR-37).
3. The User lists pending TransactionDrafts, then reviews and corrects a draft and confirms or discards it; only a confirmed draft becomes a Transaction (BR-34).
4. The User gives feedback on a suggestion (BR-37).
5. *Alternative:* if the System cannot extract the required details, it says what is missing; the User completes the draft or records the Transaction manually.

### 6.16 Supporting BF — Financial Insights

This flow describes how the System analyzes financial information and surfaces insights.

1. The System analyzes the financial information each User may see and generates FinancialInsights — spending patterns, trends, unusual activities, potential Budget overruns, risks, FinancialPlan deviations, and improvement opportunities (BR-35).
2. When a significant financial event or potential problem is identified, the System notifies the affected Users.
3. The User lists their FinancialInsights and views each insight's explanation and supporting information (BR-36).
4. The User dismisses or rates an insight (BR-37).
5. A PARENT views Family-wide insights (BR-35).

### 6.17 Supporting BF — AI Financial Assistant

This flow describes how Users interact with their financial information in natural language.

1. The User asks a question about their finances; the AI Financial Assistant answers with supporting information, labels facts versus estimates, or states that the information is insufficient (BR-35, BR-36).
2. The User evaluates a scenario or the feasibility of a FinancialGoal.
3. The User states an intention (e.g. "put 2,000,000 into the Travel goal every month"); the Assistant prepares the corresponding financial activity, and the User confirms, edits, or rejects it (BR-34).
4. The User lists, reopens, or deletes past conversations.

### 6.18 Supporting BF — Reporting and Dashboard

This flow describes how Users review financial information.

1. The User opens the Dashboard or a Financial Report.
2. The User filters by date range and scope.
3. A PARENT views the consolidated Family Dashboard and Financial Reports.
4. The User navigates from a summary to its detail screen.

> **Traceability:** Business flows are written before Features and User Stories and do not reference them.
> Traceability runs the other way: every Feature and User Story in §7 MUST trace to a §2 Domain Entity or to a
> step of a flow in this section (see the §7 derivation principle). A flow step that requires a user action or a
> system decision but has no corresponding story means §7 is incomplete; a purely internal step needs no story.

---

## 7. Features and User Stories

> **Derivation principle:** Features and User Stories are derived from two upstream sources —
> do not invent features that cannot be traced to one of these. If a feature has no trace,
> update §2 or §6 first.
>
> | Source | Drives | Typical story actions |
> |--------|--------|-----------------------|
> | **§2 Domain Entities** | Data-centric features | Create, view, update, delete an entity; trigger a state transition (§2.3) |
> | **§6 Business Flows** | Journey-centric features | Actor performs a step in a named flow; system responds to a flow event |
>
> A Feature that cannot be traced to either source is a signal that §2 or §6 is incomplete —
> update those sections before writing the stories.
>
> **User story format:** **As a** {ROLE}, **I want to** {action} **so that** {value}.
>
> All domain nouns used in stories MUST be defined in §2.2.
> All business rules cited in acceptance criteria MUST have a BR-{nn} entry in §2.4.
>
> **Actors:** a story tagged `(PARENT, CHILD)` is available to both Roles, subject to the personal/shared access rules of BR-25 (e.g. only a PARENT manages a shared resource). Role (§3.1) is predefined and has no Feature of its own — its rules are enforced by every Feature.

---

### 7.1 System Security (SS)

> Spec: [specs/001-system-security/spec.md](specs/001-system-security/spec.md)

Ensures secure access to the System by allowing Users to log in, log out, and recover access safely, protecting financial data. Each User is authorized to see only the data their Role, Family membership, and financial access permissions allow (BR-24, BR-25).

#### 7.1.1 SS-US-01: Login (ADMIN, PARENT, CHILD) [MVP]

**As a/an** ADMIN, PARENT, or CHILD, **I want to** log in to the System with my email and password **so that** I can securely access my own account and the data/actions permitted to my Role.


#### 7.1.2 SS-US-02: Logout (ADMIN, PARENT, CHILD) [MVP]


#### 7.1.3 SS-US-03: Recover Account Access (ADMIN, PARENT, CHILD)

---

### 7.2 User Management (UM)

Lets a Visitor register and activate an FFM account, and lets every User manage their own account information. The ADMIN can list User accounts across the platform (e.g. to locate a Family from a support request) without any access to financial information (BR-24). Registering creates a new Family (BR-21); joining an existing Family happens through an Invitation instead (§7.4 MM-US-08).

#### 7.2.1 UM-US-01: Register an FFM Account (Visitor) [MVP]


#### 7.2.2 UM-US-02: List Users (ADMIN)


#### 7.2.3 UM-US-03: Search Users (ADMIN)


#### 7.2.4 UM-US-04: View My Profile (ADMIN, PARENT, CHILD)

**As a/an** ADMIN, PARENT, or CHILD, **I want to** view my own profile details **so that** I can confirm my account information before editing it.

**Acceptance Criteria:**

```gherkin
Background:
  Given the User is logged in

Scenario: View own profile successfully
  When the User opens the "My Profile" screen
  Then the System shows the User's full name, email, Role, Family name, and account creation date
    And the System does not show any other User's profile information
```


#### 7.2.5 UM-US-05: Update My Profile (ADMIN, PARENT, CHILD)


#### 7.2.6 UM-US-06: Verify My Email Address (Visitor) [MVP]


#### 7.2.7 UM-US-07: Change My Password (ADMIN, PARENT, CHILD)

---

### 7.3 Family Management (FM)

Lets Members see and configure their Family, and lets the ADMIN manage customer Families' operational status without ever seeing their financial information (BR-24).

#### 7.3.1 FM-US-01: List Families (ADMIN)

**As an** ADMIN, **I want to** list the customer Families on the platform **so that** I can see their operational status before suspending, reactivating, or closing one.

**Acceptance Criteria:**

```gherkin
Background:
  Given the ADMIN is logged in

Scenario: List Families successfully
  When the ADMIN opens the "Manage Families" screen
  Then the System shows every customer Family's name, operational status (active/suspended), number of Members, and creation date
    And the System does not show the Platform Family as a customer Family (BR-32)
    And the System does not show any Family's Wallets, Transactions, Budgets, Assets, Liabilities, InvestmentPortfolios, FinancialGoals, FinancialPlans, or Notifications (BR-24)
```


#### 7.3.2 FM-US-02: Search Families (ADMIN)


#### 7.3.3 FM-US-03: View My Family (PARENT, CHILD)


#### 7.3.4 FM-US-04: View a Family (ADMIN)


#### 7.3.5 FM-US-05: Update the Family Settings (PARENT)


#### 7.3.6 FM-US-06: Close a Family (ADMIN)

**As an** ADMIN, **I want to** permanently close a customer Family **so that** Families that will never use the platform again — and their data — don't remain in the System indefinitely.

**Acceptance Criteria:**

```gherkin
Background:
  Given the ADMIN is logged in

Scenario: Reject closing an active Family
  Given a customer Family "Truong Family" is active
  When the ADMIN selects the Family and taps "Close"
  Then the System does not close the Family
    And the System shows error "Family must be suspended before it can be closed" (BR-17)

Scenario: Close a suspended Family successfully
  Given a customer Family "Truong Family" is suspended
  When the ADMIN selects the Family and taps "Close"
    And the ADMIN confirms the closure
  Then the System permanently deletes the Family together with its Members, Users, and all of its financial data (BR-17, §2.3 Composition)
    And the System shows message "Family closed"
```


#### 7.3.7 FM-US-07: Maintain Exchange Rates (PARENT)


#### 7.3.8 FM-US-08: Suspend a Family (ADMIN)

**As an** ADMIN, **I want to** suspend a customer Family **so that** its Members can no longer access the platform, without losing the Family's financial data.

**Acceptance Criteria:**

```gherkin
Background:
  Given the ADMIN is logged in
    And a customer Family "Truong Family" exists and is active

Scenario: Suspend a Family successfully
  When the ADMIN selects the Family and taps "Suspend"
  Then the System marks the Family as suspended
    And the System shows message "Family suspended"
    And no User of the Family can log in any longer (BR-16)
    And the Family's data remains unchanged (BR-16)

Scenario: Reject login for a User of a suspended Family
  Given the Family "Truong Family" is suspended
  When a User of that Family attempts to log in with valid credentials
  Then the System does not issue a session
    And the System shows error "Account is suspended"
```


#### 7.3.9 FM-US-09: Reactivate a Family (ADMIN)

---

### 7.4 Member Management (MM)

Lets PARENTs grow and maintain their Family: invite people by email with an intended Role, manage pending Invitations, change Roles, and remove Members — while always keeping at least one PARENT (BR-20) and preserving the history of removed Members (BR-23).

#### 7.4.1 MM-US-01: Invite a Member (PARENT)


#### 7.4.2 MM-US-02: List Members and Pending Invitations (PARENT)


#### 7.4.3 MM-US-03: Search Members (PARENT)


#### 7.4.4 MM-US-04: View a Member (PARENT)


#### 7.4.5 MM-US-05: Change a Member's Role (PARENT)


#### 7.4.6 MM-US-06: Remove a Member (PARENT)


#### 7.4.7 MM-US-07: Cancel a Pending Invitation (PARENT)


#### 7.4.8 MM-US-08: Accept an Invitation (Visitor)

---

### 7.5 Wallet Management (WM)

Allows Users to create and manage personal and shared Wallets that represent different sources of money and view current balances.

#### 7.5.1 WM-US-01: Create a Wallet (PARENT, CHILD) [MVP]


#### 7.5.2 WM-US-02: List Wallets (PARENT, CHILD) [MVP]


#### 7.5.3 WM-US-03: Search Wallets (PARENT, CHILD)


#### 7.5.4 WM-US-04: View a Wallet (PARENT, CHILD) [MVP]


#### 7.5.5 WM-US-05: Update a Wallet (PARENT, CHILD)


#### 7.5.6 WM-US-06: Delete a Wallet (PARENT, CHILD)

**As a** PARENT or CHILD, **I want to** delete a Wallet I manage and no longer use **so that** my Wallet list only reflects sources of money that are still relevant.

**Acceptance Criteria:**

```gherkin
Background:
  Given the User is logged in
    And the User manages a Wallet "Old Bank Account" (BR-25)

Scenario: Delete a Wallet successfully
  When the User selects "Old Bank Account" and taps "Delete"
    And the User confirms the deletion
  Then the System deletes the Wallet
    And the System also deletes all Transactions and RecurringTransactions that belonged to that Wallet (§2.3 Composition)
    And the System shows message "Wallet deleted successfully"

Scenario: Warn before deleting a Wallet with existing Transactions
  Given the Wallet "Old Bank Account" has 1 or more Transactions or RecurringTransactions
  When the User selects "Old Bank Account" and taps "Delete"
  Then the System shows a confirmation warning that its Transactions and RecurringTransactions will also be permanently deleted
```


#### 7.5.7 WM-US-07: Set a Wallet as default (PARENT, CHILD)

---

### 7.6 Category Management (CM)

Enables a Family to maintain its own Category structure — predefined and Family-defined Categories and Subcategories — used to classify Transactions and scope Budgets.

#### 7.6.1 CM-US-01: Create a Category (PARENT) [MVP]


#### 7.6.2 CM-US-02: List Categories (PARENT, CHILD) [MVP]


#### 7.6.3 CM-US-03: Search Categories (PARENT, CHILD)


#### 7.6.4 CM-US-04: View a Category (PARENT, CHILD)


#### 7.6.5 CM-US-05: Update a Category (PARENT)


#### 7.6.6 CM-US-06: Delete a Category (PARENT)

---

### 7.7 Transaction Management (TM)

Enables Users to record, view, and manage income, expense, and transfer Transactions, recurring Transactions, and the change history of every Transaction. Activities involving Assets, Liabilities, and Investments are recorded from §7.9, §7.10, and §7.11 and appear in the same Transaction list.

#### 7.7.1 TM-US-01: Create a Transaction for a Wallet (PARENT, CHILD) [MVP]

**As a** PARENT or CHILD, **I want to** create a transaction for a wallet **so that** I can track income and expenses and keep the wallet balance updated.

**Acceptance Criteria:**

```gherkin
Background:
  Given the User is logged in
   And the User may record Transactions in an existing wallet named "Main Wallet" (BR-25)
   And the wallet currency is "VND"
   And the wallet current balance is 1,000,000

Scenario: Create an expense transaction successfully
  Given the User is on the "Create Transaction" screen for "Main Wallet"
  When the User selects transaction type "Expense"
   And the User enters amount 200,000
   And the User selects category "Food"
   And the User sets date "2025-12-23"
   And the User enters note "Lunch"
   And the User taps "Save"
  Then the System creates a transaction in "Main Wallet"
   And the transaction type is "Expense"
   And the transaction amount is 200,000
   And the transaction category is "Food"
   And the transaction date is "2025-12-23"
   And the transaction's responsible Member is the current User's Member
   And the System decreases the wallet balance to 800,000
   And the System shows message "Transaction created successfully"

Scenario: Create an income transaction successfully
  Given the User is on the "Create Transaction" screen for "Main Wallet"
  When the User selects transaction type "Income"
   And the User enters amount 500,000
   And the User selects category "Salary"
   And the User sets date "2025-12-23"
   And the User taps "Save"
  Then the System creates a transaction in "Main Wallet"
   And the transaction type is "Income"
   And the transaction amount is 500,000
   And the transaction category is "Salary"
   And the transaction date is "2025-12-23"
   And the System increases the wallet balance to 1,500,000
   And the System shows message "Transaction created successfully"

Scenario: Reject transaction when required fields are missing
  Given the User is on the "Create Transaction" screen for "Main Wallet"
  When the User taps "Save" without entering amount
  Then the System does not create a transaction
   And the System shows validation error "Amount is required"

Scenario: Reject transaction when amount is invalid
  Given the User is on the "Create Transaction" screen for "Main Wallet"
  When the User selects transaction type "Expense"
   And the User enters amount -10,000
   And the User taps "Save"
  Then the System does not create a transaction
   And the System shows validation error "Amount must be greater than 0"

Scenario: Reject expense transaction when balance is insufficient (MVP rule)
  Given the User is on the "Create Transaction" screen for "Main Wallet"
  When the User selects transaction type "Expense"
   And the User enters amount 2,000,000
   And the User selects category "Shopping"
   And the User taps "Save"
  Then the System does not create a transaction
   And the wallet balance remains 1,000,000
   And the System shows error "Insufficient balance"

Scenario: Link an income transaction to a FinancialGoal (BR-10)
  Given the Family has an open FinancialGoal "Emergency Fund" that earmarks "Main Wallet"
  And the User is on the "Create Transaction" screen for "Main Wallet"
  When the User selects transaction type "Income"
   And the User enters amount 300,000
   And the User selects category "Salary"
   And the User selects FinancialGoal "Emergency Fund"
   And the User taps "Save"
  Then the System creates a transaction in "Main Wallet" linked to FinancialGoal "Emergency Fund"
   And the System increases "Emergency Fund"'s current progress amount by 300,000
   And the System shows message "Transaction created successfully"
```


#### 7.7.2 TM-US-02: List Transactions (PARENT, CHILD) [MVP]


#### 7.7.3 TM-US-03: Search Transactions by Wallet, Category, Type, or Date Range (PARENT, CHILD)

**As a** PARENT or CHILD, **I want to** filter the Transaction list by Wallet, Category, type, or date range **so that** I can find specific Transactions quickly as the history grows.

**Acceptance Criteria:**

```gherkin
Background:
  Given the User is logged in
    And the User can see Transactions across multiple Wallets, Categories, and dates (BR-25)

Scenario: Filter Transactions by Wallet and date range
  Given the User is on the "Transactions" screen
  When the User selects Wallet "Main Wallet"
    And the User sets date range "2025-12-01" to "2025-12-31"
  Then the System shows only Transactions belonging to "Main Wallet" dated within that range

Scenario: Filter Transactions by Category and type
  Given the User is on the "Transactions" screen
  When the User selects Category "Food"
    And the User selects type "Expense"
  Then the System shows only expense Transactions classified under "Food"

Scenario: No Transactions match the filter
  Given the User is on the "Transactions" screen
  When the User applies a filter that matches no Transaction
  Then the System shows an empty state message "No transactions found"
```


#### 7.7.4 TM-US-04: View a Transaction (PARENT, CHILD) [MVP]


#### 7.7.5 TM-US-05: Update a Transaction (PARENT, CHILD)


#### 7.7.6 TM-US-06: Delete a Transaction (PARENT, CHILD)


#### 7.7.7 TM-US-07: Create a RecurringTransaction (PARENT, CHILD)


#### 7.7.8 TM-US-08: List RecurringTransactions (PARENT, CHILD)


#### 7.7.9 TM-US-09: Update a RecurringTransaction (PARENT, CHILD)


#### 7.7.10 TM-US-10: Delete a RecurringTransaction (PARENT, CHILD)


#### 7.7.11 TM-US-11: Transfer Money Between Wallets (PARENT, CHILD)


#### 7.7.12 TM-US-12: View a Transaction's Change History (PARENT, CHILD)

---

### 7.8 Budget Management (BM)

Allows Users to plan and monitor spending by defining personal or shared Budgets for specific Categories and periods, and lets PARENTs monitor consolidated Family Budget performance.

#### 7.8.1 BM-US-01: Create a Budget (PARENT, CHILD) [MVP]


#### 7.8.2 BM-US-02: List Budgets (PARENT, CHILD) [MVP]


#### 7.8.3 BM-US-03: Search Budgets (PARENT, CHILD)


#### 7.8.4 BM-US-04: View a Budget (PARENT, CHILD) [MVP]


#### 7.8.5 BM-US-05: Update a Budget (PARENT, CHILD)


#### 7.8.6 BM-US-06: Delete a Budget (PARENT, CHILD)


#### 7.8.7 BM-US-07: View Family Budget Performance (PARENT)

---

### 7.9 Asset Management (AM)

Allows Users to record personal and shared Assets that are not already represented by a Wallet or an Investment (e.g. gold, real estate, vehicles, receivables), keep their valuations up to date, and record acquisitions and disposals.

#### 7.9.1 AM-US-01: Create an Asset (PARENT, CHILD)


#### 7.9.2 AM-US-02: List Assets (PARENT, CHILD)


#### 7.9.3 AM-US-03: Search Assets (PARENT, CHILD)


#### 7.9.4 AM-US-04: View an Asset (PARENT, CHILD)


#### 7.9.5 AM-US-05: Update an Asset (PARENT, CHILD)


#### 7.9.6 AM-US-06: Delete an Asset (PARENT, CHILD)


#### 7.9.7 AM-US-07: Update an Asset's Valuation (PARENT, CHILD)


#### 7.9.8 AM-US-08: Record an Asset Acquisition or Disposal (PARENT, CHILD)

---

### 7.10 Liability Management (LM)

Allows Users to record personal and shared Liabilities, track outstanding amounts and repayment obligations, and record borrowing, repayments, interest payments, and adjustments.

#### 7.10.1 LM-US-01: Create a Liability (PARENT, CHILD)


#### 7.10.2 LM-US-02: List Liabilities (PARENT, CHILD)


#### 7.10.3 LM-US-03: Search Liabilities (PARENT, CHILD)


#### 7.10.4 LM-US-04: View a Liability (PARENT, CHILD)


#### 7.10.5 LM-US-05: Update a Liability (PARENT, CHILD)


#### 7.10.6 LM-US-06: Delete a Liability (PARENT, CHILD)


#### 7.10.7 LM-US-07: Record a Liability Activity (PARENT, CHILD)

---

### 7.11 Investment Management (IM)

Enables Users to create personal or shared InvestmentPortfolios, record Investments and their activities, and monitor performance (Profit/Loss, XIRR) and allocation against a target.

#### 7.11.1 IM-US-01: Create an InvestmentPortfolio (PARENT, CHILD)


#### 7.11.2 IM-US-02: List InvestmentPortfolios (PARENT, CHILD)


#### 7.11.3 IM-US-03: View an InvestmentPortfolio (PARENT, CHILD)


#### 7.11.4 IM-US-04: Update the InvestmentPortfolio Settings (PARENT, CHILD)


#### 7.11.5 IM-US-05: Delete an InvestmentPortfolio (PARENT, CHILD)


#### 7.11.6 IM-US-06: Add an Investment (PARENT, CHILD)


#### 7.11.7 IM-US-07: Search Investments (PARENT, CHILD)


#### 7.11.8 IM-US-08: View an Investment (PARENT, CHILD)


#### 7.11.9 IM-US-09: Update an Investment (PARENT, CHILD)


#### 7.11.10 IM-US-10: Delete an Investment (PARENT, CHILD)


#### 7.11.11 IM-US-11: Record an Investment Activity (PARENT, CHILD)


#### 7.11.12 IM-US-12: View InvestmentPortfolio Performance (PARENT, CHILD)


#### 7.11.13 IM-US-13: View Rebalancing Adjustments (PARENT, CHILD)

---

### 7.12 Goal Management (GM)

Allows Users to define personal or shared FinancialGoals, earmark financial resources for them, and track progress toward achieving them.

#### 7.12.1 GM-US-01: Create a FinancialGoal (PARENT, CHILD)


#### 7.12.2 GM-US-02: List FinancialGoals (PARENT, CHILD)


#### 7.12.3 GM-US-03: Search FinancialGoals (PARENT, CHILD)


#### 7.12.4 GM-US-04: View a FinancialGoal (PARENT, CHILD)


#### 7.12.5 GM-US-05: Update a FinancialGoal (PARENT, CHILD)


#### 7.12.6 GM-US-06: Delete a FinancialGoal (PARENT, CHILD)

**As a** PARENT or CHILD, **I want to** delete a FinancialGoal I no longer want to track **so that** the Goals list only reflects targets that still matter.

**Acceptance Criteria:**

```gherkin
Background:
  Given the User is logged in
    And the User manages a FinancialGoal "Old Laptop Fund" (BR-25)

Scenario: Delete a FinancialGoal successfully
  When the User selects "Old Laptop Fund" and taps "Delete"
    And the User confirms the deletion
  Then the System deletes the FinancialGoal
    And any Transaction previously linked to "Old Laptop Fund" becomes unlinked from any Goal (BR-14)
    And the amounts earmarked for "Old Laptop Fund" are released (BR-14)
    And the System shows message "FinancialGoal deleted successfully"
```


#### 7.12.7 GM-US-07: Close a FinancialGoal (PARENT, CHILD)


#### 7.12.8 GM-US-08: Earmark a Resource for a FinancialGoal (PARENT, CHILD)


#### 7.12.9 GM-US-09: Record a FinancialGoal Contribution or Withdrawal (PARENT, CHILD)

---

### 7.13 Financial Planning (FP)

Allows Users to create personal or shared FinancialPlans for a period, compare them with actual results, and project their future financial position under alternative scenarios.

#### 7.13.1 FP-US-01: Create a FinancialPlan (PARENT, CHILD)


#### 7.13.2 FP-US-02: List FinancialPlans (PARENT, CHILD)


#### 7.13.3 FP-US-03: Search FinancialPlans (PARENT, CHILD)


#### 7.13.4 FP-US-04: View a FinancialPlan (PARENT, CHILD)


#### 7.13.5 FP-US-05: Update a FinancialPlan (PARENT, CHILD)


#### 7.13.6 FP-US-06: Delete a FinancialPlan (PARENT, CHILD)


#### 7.13.7 FP-US-07: Compare a FinancialPlan against Actual Results (PARENT, CHILD)


#### 7.13.8 FP-US-08: Project the Future Financial Position (PARENT, CHILD)


#### 7.13.9 FP-US-09: Compare Financial Scenarios (PARENT, CHILD)

---

### 7.14 Notification Handling (NH)

Informs Users in-app about important financial events — upcoming payments, recurring Transactions, Budget thresholds, FinancialGoal milestones, Asset maturity dates, and Liability repayments — according to their preferences and access permissions.

#### 7.14.1 NH-US-01: View the list of Notifications (PARENT, CHILD) [MVP]


#### 7.14.2 NH-US-02: Search Notifications (PARENT, CHILD)


#### 7.14.3 NH-US-03: View a Notification (PARENT, CHILD) [MVP]


#### 7.14.4 NH-US-04: Dismiss a Notification (PARENT, CHILD)

**As a** PARENT or CHILD, **I want to** dismiss a Notification I no longer need to see **so that** my Notification list only shows items that are still relevant.

**Acceptance Criteria:**

```gherkin
Background:
  Given the User is logged in
    And the User has a Notification "Budget limit reached for Food"

Scenario: Dismiss a Notification successfully
  When the User selects the Notification and taps "Dismiss"
    And the User confirms the dismissal
  Then the System permanently removes the Notification from the User's list
    And the System shows message "Notification dismissed"
```


#### 7.14.5 NH-US-05: Mark a Notification as Read (PARENT, CHILD)


#### 7.14.6 NH-US-06: Mark a Notification as Unread (PARENT, CHILD)

**As a** PARENT or CHILD, **I want to** mark a previously-read Notification as unread **so that** I can flag it for follow-up later, the same way I would with an email.

**Acceptance Criteria:**

```gherkin
Background:
  Given the User is logged in
    And a Notification is currently marked as read

Scenario: Mark a Notification as unread successfully
  When the User selects the Notification and taps "Mark as Unread"
  Then the System marks the Notification as unread
    And the Notification counts toward the User's unread badge again (NH-US-01)
```


#### 7.14.7 NH-US-07: Manage Notification Preferences (PARENT, CHILD)

---

### 7.15 Import and Export (IE)

Lets Users import financial data from supported files with validation, duplicate detection, and review before confirmation (BR-30), and export financial data and Financial Reports — always within their Family and access permissions.

#### 7.15.1 IE-US-01: Import Financial Data from a File (PARENT, CHILD)


#### 7.15.2 IE-US-02: Review and Confirm an Import (PARENT, CHILD)


#### 7.15.3 IE-US-03: Export Financial Data (PARENT, CHILD)


#### 7.15.4 IE-US-04: Export a Financial Report (PARENT, CHILD)

---

### 7.16 AI Data Capture (ADC)

Lets Users record Transactions from natural-language descriptions, voice input, receipt images, and financial documents: the System extracts the details, suggests a Category and Wallet, flags quality issues, and waits for the User to review and confirm (BR-34).

#### 7.16.1 ADC-US-01: Capture a Transaction from a Natural-Language Description (PARENT, CHILD)


#### 7.16.2 ADC-US-02: Capture a Transaction from Voice Input (PARENT, CHILD)


#### 7.16.3 ADC-US-03: Capture a Transaction from a Receipt Image (PARENT, CHILD)


#### 7.16.4 ADC-US-04: Capture Transactions from a Financial Document (PARENT, CHILD)


#### 7.16.5 ADC-US-05: List Pending TransactionDrafts (PARENT, CHILD)


#### 7.16.6 ADC-US-06: Review and Confirm a TransactionDraft (PARENT, CHILD)

**As a** PARENT or CHILD, **I want to** review, correct, and confirm the Transaction the System extracted for me **so that** nothing enters my financial records unless I have checked it.

**Acceptance Criteria:**

```gherkin
Background:
  Given the User is logged in
    And the User may record Transactions in Wallet "Main Wallet" (BR-25)
    And the User has a pending TransactionDraft extracted from "Lunch with team 250k today"
    And the draft shows type "Expense", amount 250,000, today's date, suggested Category "Food", and suggested Wallet "Main Wallet"

Scenario: Confirm a corrected TransactionDraft
  When the User changes the Category to "Entertainment"
    And the User taps "Confirm"
  Then the System creates an expense Transaction of 250,000 in "Main Wallet" under "Entertainment"
    And the TransactionDraft is marked confirmed
    And the System records the Category correction as feedback for future suggestions (BR-37)

Scenario: Discard a TransactionDraft
  When the User taps "Discard"
  Then the System does not create any Transaction (BR-34)
    And the TransactionDraft is marked discarded

Scenario: Warn about a potential duplicate
  Given "Main Wallet" already has an expense Transaction of 250,000 dated today
  When the User opens the TransactionDraft
  Then the System flags the draft as a potential duplicate and shows the existing Transaction (BR-30)
```


#### 7.16.7 ADC-US-07: Give Feedback on a Suggestion (PARENT, CHILD)

---

### 7.17 Financial Insights (FI)

Analyzes the financial information each User may see and presents explained FinancialInsights — patterns, trends, unusual activities, risks, FinancialPlan deviations, and improvement opportunities — proactively when something significant happens (BR-35, BR-36).

#### 7.17.1 FI-US-01: List My FinancialInsights (PARENT, CHILD)


#### 7.17.2 FI-US-02: Search FinancialInsights (PARENT, CHILD)


#### 7.17.3 FI-US-03: View a FinancialInsight's Explanation (PARENT, CHILD)


#### 7.17.4 FI-US-04: Dismiss a FinancialInsight (PARENT, CHILD)


#### 7.17.5 FI-US-05: Get Notified of a Proactive FinancialInsight (PARENT, CHILD)


#### 7.17.6 FI-US-06: Rate a FinancialInsight (PARENT, CHILD)


#### 7.17.7 FI-US-07: View Family-wide FinancialInsights (PARENT)

---

### 7.18 AI Financial Assistant (AFA)

Lets Users ask questions about their authorized financial information in natural language, evaluate scenarios and FinancialGoal feasibility, and prepare financial activities that take effect only after explicit confirmation (BR-34, BR-35, BR-36).

#### 7.18.1 AFA-US-01: Ask the AI Financial Assistant about My Finances (PARENT, CHILD)


#### 7.18.2 AFA-US-02: List My AssistantConversations (PARENT, CHILD)


#### 7.18.3 AFA-US-03: Search AssistantConversations (PARENT, CHILD)


#### 7.18.4 AFA-US-04: View an AssistantConversation (PARENT, CHILD)


#### 7.18.5 AFA-US-05: Delete an AssistantConversation (PARENT, CHILD)


#### 7.18.6 AFA-US-06: Evaluate a Scenario with the AI Financial Assistant (PARENT, CHILD)


#### 7.18.7 AFA-US-07: Prepare a Financial Activity with the AI Financial Assistant (PARENT, CHILD)

**As a** PARENT or CHILD, **I want to** tell the AI Financial Assistant what I want to do in my own words and have it prepare the matching financial activity **so that** I can act quickly without the System ever changing my records on its own.

**Acceptance Criteria:**

```gherkin
Background:
  Given the User is logged in
    And the User manages a FinancialGoal "Travel" and a Wallet "Main Wallet" (BR-25)

Scenario: Confirm a prepared financial activity
  When the User writes "move 2 million from Main Wallet to my Travel goal"
  Then the AI Financial Assistant shows a prepared FinancialGoal contribution of 2,000,000 from "Main Wallet" to "Travel" for confirmation
    And no financial record has changed yet (BR-34)
  When the User taps "Confirm"
  Then the System records the contribution (GM-US-09)

Scenario: Reject a prepared financial activity
  Given the AI Financial Assistant has prepared an activity
  When the User taps "Reject"
  Then the System does not create, modify, or delete any financial record (BR-34)

Scenario: Refuse an activity outside the User's permissions
  Given the User is a CHILD
  When the User asks to delete the Family's shared Wallet "Family Bank Account"
  Then the AI Financial Assistant does not prepare the activity
    And it explains that the User is not permitted to manage that Wallet (BR-25, BR-35)
```

---

### 7.19 Financial Reporting (RPT)

Provides Users with Financial Reports on income, expenses, cash flow, and Net Worth for chosen periods and scopes, and lets PARENTs view consolidated Family Reports (BR-12, BR-27, BR-29).

#### 7.19.1 RPT-US-01: View the Summary Report (PARENT, CHILD) [MVP]


#### 7.19.2 RPT-US-02: View Income Report (PARENT, CHILD)


#### 7.19.3 RPT-US-03: View Expense Report (PARENT, CHILD)


#### 7.19.4 RPT-US-04: Filter Reports by Date (PARENT, CHILD)


#### 7.19.5 RPT-US-05: Filter Reports by Member, Wallet, or Category (PARENT, CHILD)


#### 7.19.6 RPT-US-06: View the Net Worth Report (PARENT, CHILD)


#### 7.19.7 RPT-US-07: View the Cash Flow Report (PARENT, CHILD)


#### 7.19.8 RPT-US-08: View Consolidated Family Reports (PARENT)

---

### 7.20 Dashboard (DB)

Gives Users an at-a-glance view of their financial health without navigating through multiple Features (§3.20, §6.18), and gives PARENTs the consolidated Family view.

#### 7.20.1 DB-US-01: View the Dashboard (PARENT, CHILD)

**As a** PARENT or CHILD, **I want to** view a dashboard summarizing my financial status **so that** I can understand my financial health at a glance without opening every Feature individually.

**Acceptance Criteria:**

```gherkin
Background:
  Given the User is logged in
    And the User can see Wallets, Transactions, Budgets, and FinancialGoals (BR-25)

Scenario: View the Dashboard successfully
  When the User opens the Dashboard
  Then the System shows the current Wallet balances
    And the System shows the most recent Transactions
    And the System shows total income, total expenses, and net cash flow for the current month
    And the System shows the status of the Budgets
    And the System shows total Assets, total Liabilities, and Net Worth (BR-27)
    And the System shows progress toward open FinancialGoals
    And the System shows only data the User is permitted to see (BR-13)
```


#### 7.20.2 DB-US-02: Filter the Dashboard by Date Range (PARENT, CHILD)

**As a** PARENT or CHILD, **I want to** filter the Dashboard's summary and trend information by date range **so that** I can review financial health for a specific period instead of only the default view.

**Acceptance Criteria:**

```gherkin
Background:
  Given the User is logged in
    And the User can see Transactions spanning multiple months (BR-25)

Scenario: Filter the Dashboard by date range successfully
  Given the User is on the Dashboard
  When the User sets date range "2025-01-01" to "2025-06-30"
  Then the System recalculates the Dashboard's balances, recent Transactions, income and expenses, Budget status, and Goal progress for that range
    And the System shows only data the User is permitted to see (BR-13)
```


#### 7.20.3 DB-US-03: Navigate from a Dashboard Summary to its Detail Screen (PARENT, CHILD)

**As a** PARENT or CHILD, **I want to** tap a summary card on the Dashboard (e.g. a Wallet balance, a Budget's progress bar, a Goal) **so that** I can jump straight to that item's full detail screen without searching for it manually.

**Acceptance Criteria:**

```gherkin
Background:
  Given the User is logged in
    And the Dashboard shows at least one Wallet, Budget, and FinancialGoal

Scenario: Navigate from the Dashboard to a Wallet's detail screen
  When the User taps a Wallet balance card on the Dashboard
  Then the System opens that Wallet's detail screen (WM-US-04)

Scenario: Navigate from the Dashboard to a Budget's detail screen
  When the User taps a Budget progress bar on the Dashboard
  Then the System opens that Budget's detail screen (BM-US-04)
```


#### 7.20.4 DB-US-04: View the Consolidated Family Dashboard (PARENT)

---

### Feature-level Release (Overview)

The following table shows how the complete product scope defined in the SRS is delivered incrementally.
The MVP lets an Individual (a one-Member Family) register and manage day-to-day finances; family collaboration, wealth tracking, planning, and AI features are introduced in later releases as the product evolves.

| No. | Feature | MVP | Release 1 | Release 2 | Release 3 | Note |
|-----|---------|-----|-----------|-----------|-----------|------|
| 1 | System Security | ✔ | ✔ | ✔ | ✔ | Authentication, authorization, Tenant isolation; account recovery from Release 1 |
| 2 | User Management | ✔ | ✔ | ✔ | ✔ | Self-registration with email verification creates the Family |
| 3 | Family Management | | ✔ | ✔ | ✔ | Family settings and ADMIN platform operations |
| 4 | Member Management | | ✔ | ✔ | ✔ | Turns an Individual into a multi-Member Family |
| 5 | Wallet Management | ✔ | ✔ | ✔ | ✔ | Core financial structure; shared Wallets from Release 1 |
| 6 | Category Management | ✔ | ✔ | ✔ | ✔ | Predefined Categories seeded per Family |
| 7 | Transaction Management | ✔ | ✔ | ✔ | ✔ | Core financial activities; transfers and recurring Transactions from Release 1 |
| 8 | Budget Management | ✔ | ✔ | ✔ | ✔ | Essential for spending control and planning |
| 9 | Asset Management | | | ✔ | ✔ | Needed for Net Worth |
| 10 | Liability Management | | | ✔ | ✔ | Needed for Net Worth |
| 11 | Investment Management | | | ✔ | ✔ | Advanced feature for mature users |
| 12 | Goal Management | | ✔ | ✔ | ✔ | Depends on stable budgeting and reporting |
| 13 | Financial Planning | | | | ✔ | Depends on Assets, Liabilities, Investments, and Goals |
| 14 | Notification Handling | ✔ | ✔ | ✔ | ✔ | User feedback and engagement |
| 15 | Import and Export | | | | ✔ | Reduces manual entry for established Families |
| 16 | AI Data Capture | | | | ✔ | Builds on Transaction Management; needs an AI service (§8.1) |
| 17 | Financial Insights | | | | ✔ | Needs enough history, Budgets, and FinancialPlans to analyze |
| 18 | AI Financial Assistant | | | | ✔ | Reads every other Feature; prepared activities always need confirmation (BR-34) |
| 19 | Financial Reporting | ✔ | ✔ | ✔ | ✔ | Net Worth and consolidated Family Reports from Release 2 |
| 20 | Dashboard | | ✔ | ✔ | ✔ | High-level financial insights; consolidated Family view from Release 2 |

---

## 8. External Dependencies

### 8.1 Third-Party APIs

| Dependency | Provider | Purpose | Failure mode |
|------------|----------|---------|--------------|
| Email delivery service | {Vendor / SMTP relay} | Sends email verification, Invitation, and account recovery messages (§3.2, §3.4) | Visitors cannot activate accounts, Invitations cannot be delivered, and Users cannot recover access until the service recovers; messages are retried (§4.6) |
| AI service (language model, speech-to-text, image and document recognition) | {Vendor} | Extracts financial information from unstructured inputs (§3.16), generates FinancialInsights (§3.17), and powers the AI Financial Assistant (§3.18) | AI features are unavailable; manual entry, import, reports, and every other Feature keep working (§4.6) |

### 8.2 Internal Systems / Legacy Services

| Dependency | Owner team | Purpose | Failure mode |
|------------|-----------|---------|--------------|
| {Name} | {Team} | {Purpose} | {Impact} |

### 8.3 Infrastructure Dependencies

| Dependency | Type | Purpose | Failure mode |
|------------|------|---------|--------------|
| Internet hosting with a public domain and TLS certificate | {Managed} | Serves the multi-tenant FFM service to Families over the internet (§1.3.1) | The service is unreachable for all Families |
| Home-LAN host | Self-managed | Development and QC environment (RUNBOOK) | QC verification is blocked; no impact on Families |
