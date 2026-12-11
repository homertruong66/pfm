# Family Finance Management (FFM) - Software Design Specification (SDS)


| Version | Date | Author | Change |
|---------|------|--------|--------|
| 1.0 | 08-Dec-2026 | Homer Truong | Initial draft |

---

## Table of Contents

- [1. Introduction](#1-introduction)
  - [1.1 Purpose](#11-purpose)
  - [1.2 Scope](#12-scope)
  - [1.3 Assumptions and Constraints](#13-assumptions-and-constraints)
    - [1.3.1 Assumptions](#131-assumptions)
    - [1.3.2 Constraints](#132-constraints)
  - [1.4 Definitions and Acronyms](#14-definitions-and-acronyms)
  - [1.5 Related Documents](#15-related-documents)
- [2. Technical Domain Model](#2-technical-domain-model)
  - [2.1 Domain Layer Traceability](#21-domain-layer-traceability)
  - [2.2 Domain Object](#22-domain-object)
    - [2.2.1 User](#221-user)
    - [2.2.2 Wallet](#222-wallet)
    - [2.2.3 Category](#223-category)
    - [2.2.4 Budget](#224-budget)
    - [2.2.5 Transaction](#225-transaction)
    - [2.2.6 FinancialGoal](#226-financialgoal)
    - [2.2.7 InvestmentPortfolio](#227-investmentportfolio)
    - [2.2.8 Asset](#228-asset)
    - [2.2.9 Holding](#229-holding)
    - [2.2.10 Notification](#2210-notification)
    - [2.2.11 Role](#2211-role)
  - [2.3 Domain Object Relationships](#23-domain-object-relationships)
    - [2.3.1 User – Wallet](#231-user--wallet)
    - [2.3.2 User – InvestmentPortfolio](#232-user--investmentportfolio)
    - [2.3.3 User – Notification](#233-user--notification)
    - [2.3.4 User – FinancialGoal](#234-user--financialgoal)
    - [2.3.5 User – Category](#235-user--category)
    - [2.3.6 Wallet – Transaction](#236-wallet--transaction)
    - [2.3.7 Wallet – Budget](#237-wallet--budget)
    - [2.3.8 InvestmentPortfolio – Holding](#238-investmentportfolio--holding)
    - [2.3.9 Holding – Asset](#239-holding--asset)
    - [2.3.10 Transaction – Category](#2310-transaction--category)
    - [2.3.11 Transaction – FinancialGoal](#2311-transaction--financialgoal)
    - [2.3.12 Budget – Category](#2312-budget--category)
    - [2.3.13 Category – Category (parent)](#2313-category--category-parent)
    - [2.3.14 User – Role](#2314-user--role)
  - [2.4 Domain Object State Transition Diagram (STD)](#24-domain-object-state-transition-diagram-std)
    - [User State Transition Diagram](#user-state-transition-diagram)
    - [FinancialGoal State Transition Diagram](#financialgoal-state-transition-diagram)
    - [Notification State Transition Diagram](#notification-state-transition-diagram)
- [3. UI Design](#3-ui-design)
  - [3.1 UI / UX Principles](#31-ui--ux-principles)
  - [3.2 Wireframes — UI / UX](#32-wireframes--ui--ux)
    - [Dashboard (DB)](#dashboard-db)
    - [Wallet Management (WM)](#wallet-management-wm)
    - [Category Management (CM)](#category-management-cm)
    - [Budget Management (BM)](#budget-management-bm)
    - [Transaction Management (TM)](#transaction-management-tm)
    - [Financial Reporting (RPT)](#financial-reporting-rpt)
- [4. Architecture Design](#4-architecture-design)
  - [4.1 System Context](#41-system-context)
  - [4.2 Logical View](#42-logical-view)
  - [4.3 Development View](#43-development-view)
    - [4.3.1 Frontend Architecture](#431-frontend-architecture)
    - [4.3.2 Backend Architecture (Service Layer)](#432-backend-architecture-service-layer)
    - [4.3.3 Data Design](#433-data-design)
  - [4.4 Process View](#44-process-view)
    - [4.4.1 Sequence Diagrams](#441-sequence-diagrams)
  - [4.5 Physical View](#45-physical-view)
  - [4.6 Key Scenarios](#46-key-scenarios)
  - [4.7 Architecture Principles](#47-architecture-principles)
- [5. Product Features and User Story Specification](#5-product-features-and-user-story-specification)
  - [5.1 System Security (SS)](#51-system-security-ss)
    - [5.1.1 SS-US-01: Login (ADMIN, PARENT, CHILD) [MVP]](#511-ss-us-01-login-admin-parent-child-mvp)
    - [5.1.2 SS-US-02: Logout (ADMIN, PARENT, CHILD) [MVP]](#512-ss-us-02-logout-admin-parent-child-mvp)
    - [5.1.3 SS-US-03: Recover Account Access (ADMIN, PARENT, CHILD)](#513-ss-us-03-recover-account-access-admin-parent-child)
  - [5.2 User Management (UM)](#52-user-management-um)
    - [5.2.1 UM-US-01: Register an FFM Account (Visitor) [MVP]](#521-um-us-01-register-an-ffm-account-visitor-mvp)
    - [5.2.2 UM-US-02: List Users (ADMIN)](#522-um-us-02-list-users-admin)
    - [5.2.3 UM-US-03: Search Users (ADMIN)](#523-um-us-03-search-users-admin)
    - [5.2.4 UM-US-04: View My Profile (ADMIN, PARENT, CHILD)](#524-um-us-04-view-my-profile-admin-parent-child)
    - [5.2.5 UM-US-05: Update My Profile (ADMIN, PARENT, CHILD)](#525-um-us-05-update-my-profile-admin-parent-child)
    - [5.2.6 UM-US-06: Verify My Email Address (Visitor) [MVP]](#526-um-us-06-verify-my-email-address-visitor-mvp)
    - [5.2.7 UM-US-07: Change My Password (ADMIN, PARENT, CHILD)](#527-um-us-07-change-my-password-admin-parent-child)
  - [5.3 Family Management (FM)](#53-family-management-fm)
    - [5.3.1 FM-US-01: List Families (ADMIN)](#531-fm-us-01-list-families-admin)
    - [5.3.2 FM-US-02: Search Families (ADMIN)](#532-fm-us-02-search-families-admin)
    - [5.3.3 FM-US-03: View My Family (PARENT, CHILD)](#533-fm-us-03-view-my-family-parent-child)
    - [5.3.4 FM-US-04: View a Family (ADMIN)](#534-fm-us-04-view-a-family-admin)
    - [5.3.5 FM-US-05: Update the Family Settings (PARENT)](#535-fm-us-05-update-the-family-settings-parent)
    - [5.3.6 FM-US-06: Close a Family (ADMIN)](#536-fm-us-06-close-a-family-admin)
    - [5.3.7 FM-US-07: Maintain Exchange Rates (PARENT)](#537-fm-us-07-maintain-exchange-rates-parent)
    - [5.3.8 FM-US-08: Suspend a Family (ADMIN)](#538-fm-us-08-suspend-a-family-admin)
    - [5.3.9 FM-US-09: Reactivate a Family (ADMIN)](#539-fm-us-09-reactivate-a-family-admin)
  - [5.4 Member Management (MM)](#54-member-management-mm)
    - [5.4.1 MM-US-01: Invite a Member (PARENT) [MVP]](#541-mm-us-01-invite-a-member-parent-mvp)
    - [5.4.2 MM-US-02: List Members and Pending Invitations (PARENT) [MVP]](#542-mm-us-02-list-members-and-pending-invitations-parent-mvp)
    - [5.4.3 MM-US-03: Search Members (PARENT)](#543-mm-us-03-search-members-parent)
    - [5.4.4 MM-US-04: View a Member (PARENT)](#544-mm-us-04-view-a-member-parent)
    - [5.4.5 MM-US-05: Change a Member's Role (PARENT)](#545-mm-us-05-change-a-members-role-parent)
    - [5.4.6 MM-US-06: Remove a Member (PARENT)](#546-mm-us-06-remove-a-member-parent)
    - [5.4.7 MM-US-07: Cancel a Pending Invitation (PARENT)](#547-mm-us-07-cancel-a-pending-invitation-parent)
    - [5.4.8 MM-US-08: Accept an Invitation (Visitor) [MVP]](#548-mm-us-08-accept-an-invitation-visitor-mvp)
    - [5.4.9 MM-US-09: Add a Managed Member for a Young Child (PARENT) [MVP]](#549-mm-us-09-add-a-managed-member-for-a-young-child-parent-mvp)
    - [5.4.10 MM-US-10: Invite a Managed Member to Sign In (PARENT)](#5410-mm-us-10-invite-a-managed-member-to-sign-in-parent)
  - [5.5 Wallet Management (WM)](#55-wallet-management-wm)
    - [5.5.1 WM-US-01: Create a Wallet (PARENT, CHILD) [MVP]](#551-wm-us-01-create-a-wallet-parent-child-mvp)
    - [5.5.2 WM-US-02: List Wallets (PARENT, CHILD) [MVP]](#552-wm-us-02-list-wallets-parent-child-mvp)
    - [5.5.3 WM-US-03: Search Wallets (PARENT, CHILD)](#553-wm-us-03-search-wallets-parent-child)
    - [5.5.4 WM-US-04: View a Wallet (PARENT, CHILD) [MVP]](#554-wm-us-04-view-a-wallet-parent-child-mvp)
    - [5.5.5 WM-US-05: Update a Wallet (PARENT, CHILD)](#555-wm-us-05-update-a-wallet-parent-child)
    - [5.5.6 WM-US-06: Delete a Wallet (PARENT, CHILD)](#556-wm-us-06-delete-a-wallet-parent-child)
    - [5.5.7 WM-US-07: Set a Wallet as default (PARENT, CHILD)](#557-wm-us-07-set-a-wallet-as-default-parent-child)
  - [5.6 Category Management (CM)](#56-category-management-cm)
    - [5.6.1 CM-US-01: Create a Category (PARENT)](#561-cm-us-01-create-a-category-parent)
    - [5.6.2 CM-US-02: List Categories (PARENT, CHILD) [MVP]](#562-cm-us-02-list-categories-parent-child-mvp)
    - [5.6.3 CM-US-03: Search Categories (PARENT, CHILD)](#563-cm-us-03-search-categories-parent-child)
    - [5.6.4 CM-US-04: View a Category (PARENT, CHILD)](#564-cm-us-04-view-a-category-parent-child)
    - [5.6.5 CM-US-05: Update a Category (PARENT)](#565-cm-us-05-update-a-category-parent)
    - [5.6.6 CM-US-06: Delete a Category (PARENT)](#566-cm-us-06-delete-a-category-parent)
  - [5.7 Transaction Management (TM)](#57-transaction-management-tm)
    - [5.7.1 TM-US-01: Create a Transaction for a Wallet (PARENT, CHILD) [MVP]](#571-tm-us-01-create-a-transaction-for-a-wallet-parent-child-mvp)
    - [5.7.2 TM-US-02: List Transactions (PARENT, CHILD) [MVP]](#572-tm-us-02-list-transactions-parent-child-mvp)
    - [5.7.3 TM-US-03: Search Transactions by Wallet, Category, Type, or Date Range (PARENT, CHILD)](#573-tm-us-03-search-transactions-by-wallet-category-type-or-date-range-parent-child)
    - [5.7.4 TM-US-04: View a Transaction (PARENT, CHILD) [MVP]](#574-tm-us-04-view-a-transaction-parent-child-mvp)
    - [5.7.5 TM-US-05: Update a Transaction (PARENT, CHILD) [MVP]](#575-tm-us-05-update-a-transaction-parent-child-mvp)
    - [5.7.6 TM-US-06: Delete a Transaction (PARENT, CHILD) [MVP]](#576-tm-us-06-delete-a-transaction-parent-child-mvp)
    - [5.7.7 TM-US-07: Create a RecurringTransaction (PARENT, CHILD)](#577-tm-us-07-create-a-recurringtransaction-parent-child)
    - [5.7.8 TM-US-08: List RecurringTransactions (PARENT, CHILD)](#578-tm-us-08-list-recurringtransactions-parent-child)
    - [5.7.9 TM-US-09: Update a RecurringTransaction (PARENT, CHILD)](#579-tm-us-09-update-a-recurringtransaction-parent-child)
    - [5.7.10 TM-US-10: Delete a RecurringTransaction (PARENT, CHILD)](#5710-tm-us-10-delete-a-recurringtransaction-parent-child)
    - [5.7.11 TM-US-11: Transfer Money Between Wallets (PARENT, CHILD) [MVP]](#5711-tm-us-11-transfer-money-between-wallets-parent-child-mvp)
    - [5.7.12 TM-US-12: View a Transaction's Change History (PARENT, CHILD)](#5712-tm-us-12-view-a-transactions-change-history-parent-child)
    - [5.7.13 TM-US-13: Give Pocket Money to a CHILD (PARENT) [MVP]](#5713-tm-us-13-give-pocket-money-to-a-child-parent-mvp)
    - [5.7.14 TM-US-14: Split a Shared Expense (PARENT, CHILD) [MVP]](#5714-tm-us-14-split-a-shared-expense-parent-child-mvp)
    - [5.7.15 TM-US-15: View Balances Between Members (PARENT, CHILD) [MVP]](#5715-tm-us-15-view-balances-between-members-parent-child-mvp)
    - [5.7.16 TM-US-16: Settle Up with a Member (PARENT, CHILD) [MVP]](#5716-tm-us-16-settle-up-with-a-member-parent-child-mvp)
  - [5.8 Budget Management (BM)](#58-budget-management-bm)
    - [5.8.1 BM-US-01: Create a Budget (PARENT, CHILD) [MVP]](#581-bm-us-01-create-a-budget-parent-child-mvp)
    - [5.8.2 BM-US-02: List Budgets (PARENT, CHILD) [MVP]](#582-bm-us-02-list-budgets-parent-child-mvp)
    - [5.8.3 BM-US-03: Search Budgets (PARENT, CHILD)](#583-bm-us-03-search-budgets-parent-child)
    - [5.8.4 BM-US-04: View a Budget (PARENT, CHILD) [MVP]](#584-bm-us-04-view-a-budget-parent-child-mvp)
    - [5.8.5 BM-US-05: Update a Budget (PARENT, CHILD)](#585-bm-us-05-update-a-budget-parent-child)
    - [5.8.6 BM-US-06: Delete a Budget (PARENT, CHILD)](#586-bm-us-06-delete-a-budget-parent-child)
    - [5.8.7 BM-US-07: View Family Budget Performance (PARENT)](#587-bm-us-07-view-family-budget-performance-parent)
  - [5.9 Asset Management (AM)](#59-asset-management-am)
    - [5.9.1 AM-US-01: Create an Asset (PARENT, CHILD)](#591-am-us-01-create-an-asset-parent-child)
    - [5.9.2 AM-US-02: List Assets (PARENT, CHILD)](#592-am-us-02-list-assets-parent-child)
    - [5.9.3 AM-US-03: Search Assets (PARENT, CHILD)](#593-am-us-03-search-assets-parent-child)
    - [5.9.4 AM-US-04: View an Asset (PARENT, CHILD)](#594-am-us-04-view-an-asset-parent-child)
    - [5.9.5 AM-US-05: Update an Asset (PARENT, CHILD)](#595-am-us-05-update-an-asset-parent-child)
    - [5.9.6 AM-US-06: Delete an Asset (PARENT, CHILD)](#596-am-us-06-delete-an-asset-parent-child)
    - [5.9.7 AM-US-07: Update an Asset's Valuation (PARENT, CHILD)](#597-am-us-07-update-an-assets-valuation-parent-child)
    - [5.9.8 AM-US-08: Record an Asset Acquisition or Disposal (PARENT, CHILD)](#598-am-us-08-record-an-asset-acquisition-or-disposal-parent-child)
  - [5.10 Liability Management (LM)](#510-liability-management-lm)
    - [5.10.1 LM-US-01: Create a Liability (PARENT, CHILD)](#5101-lm-us-01-create-a-liability-parent-child)
    - [5.10.2 LM-US-02: List Liabilities (PARENT, CHILD)](#5102-lm-us-02-list-liabilities-parent-child)
    - [5.10.3 LM-US-03: Search Liabilities (PARENT, CHILD)](#5103-lm-us-03-search-liabilities-parent-child)
    - [5.10.4 LM-US-04: View a Liability (PARENT, CHILD)](#5104-lm-us-04-view-a-liability-parent-child)
    - [5.10.5 LM-US-05: Update a Liability (PARENT, CHILD)](#5105-lm-us-05-update-a-liability-parent-child)
    - [5.10.6 LM-US-06: Delete a Liability (PARENT, CHILD)](#5106-lm-us-06-delete-a-liability-parent-child)
    - [5.10.7 LM-US-07: Record a Liability Activity (PARENT, CHILD)](#5107-lm-us-07-record-a-liability-activity-parent-child)
  - [5.11 Investment Management (IM)](#511-investment-management-im)
    - [5.11.1 IM-US-01: Create an InvestmentPortfolio (PARENT, CHILD)](#5111-im-us-01-create-an-investmentportfolio-parent-child)
    - [5.11.2 IM-US-02: List InvestmentPortfolios (PARENT, CHILD)](#5112-im-us-02-list-investmentportfolios-parent-child)
    - [5.11.3 IM-US-03: View an InvestmentPortfolio (PARENT, CHILD)](#5113-im-us-03-view-an-investmentportfolio-parent-child)
    - [5.11.4 IM-US-04: Update the InvestmentPortfolio Settings (PARENT, CHILD)](#5114-im-us-04-update-the-investmentportfolio-settings-parent-child)
    - [5.11.5 IM-US-05: Delete an InvestmentPortfolio (PARENT, CHILD)](#5115-im-us-05-delete-an-investmentportfolio-parent-child)
    - [5.11.6 IM-US-06: Add an Investment (PARENT, CHILD)](#5116-im-us-06-add-an-investment-parent-child)
    - [5.11.7 IM-US-07: Search Investments (PARENT, CHILD)](#5117-im-us-07-search-investments-parent-child)
    - [5.11.8 IM-US-08: View an Investment (PARENT, CHILD)](#5118-im-us-08-view-an-investment-parent-child)
    - [5.11.9 IM-US-09: Update an Investment (PARENT, CHILD)](#5119-im-us-09-update-an-investment-parent-child)
    - [5.11.10 IM-US-10: Delete an Investment (PARENT, CHILD)](#51110-im-us-10-delete-an-investment-parent-child)
    - [5.11.11 IM-US-11: Record an Investment Activity (PARENT, CHILD)](#51111-im-us-11-record-an-investment-activity-parent-child)
    - [5.11.12 IM-US-12: View InvestmentPortfolio Performance (PARENT, CHILD)](#51112-im-us-12-view-investmentportfolio-performance-parent-child)
    - [5.11.13 IM-US-13: View Rebalancing Adjustments (PARENT, CHILD)](#51113-im-us-13-view-rebalancing-adjustments-parent-child)
  - [5.12 Goal Management (GM)](#512-goal-management-gm)
    - [5.12.1 GM-US-01: Create a FinancialGoal (PARENT, CHILD) [MVP]](#5121-gm-us-01-create-a-financialgoal-parent-child-mvp)
    - [5.12.2 GM-US-02: List FinancialGoals (PARENT, CHILD) [MVP]](#5122-gm-us-02-list-financialgoals-parent-child-mvp)
    - [5.12.3 GM-US-03: Search FinancialGoals (PARENT, CHILD)](#5123-gm-us-03-search-financialgoals-parent-child)
    - [5.12.4 GM-US-04: View a FinancialGoal (PARENT, CHILD) [MVP]](#5124-gm-us-04-view-a-financialgoal-parent-child-mvp)
    - [5.12.5 GM-US-05: Update a FinancialGoal (PARENT, CHILD)](#5125-gm-us-05-update-a-financialgoal-parent-child)
    - [5.12.6 GM-US-06: Delete a FinancialGoal (PARENT, CHILD)](#5126-gm-us-06-delete-a-financialgoal-parent-child)
    - [5.12.7 GM-US-07: Close a FinancialGoal (PARENT, CHILD)](#5127-gm-us-07-close-a-financialgoal-parent-child)
    - [5.12.8 GM-US-08: Earmark a Resource for a FinancialGoal (PARENT, CHILD)](#5128-gm-us-08-earmark-a-resource-for-a-financialgoal-parent-child)
    - [5.12.9 GM-US-09: Record a FinancialGoal Contribution or Withdrawal (PARENT, CHILD) [MVP]](#5129-gm-us-09-record-a-financialgoal-contribution-or-withdrawal-parent-child-mvp)
  - [5.13 Financial Planning (FP)](#513-financial-planning-fp)
    - [5.13.1 FP-US-01: Create a FinancialPlan (PARENT, CHILD)](#5131-fp-us-01-create-a-financialplan-parent-child)
    - [5.13.2 FP-US-02: List FinancialPlans (PARENT, CHILD)](#5132-fp-us-02-list-financialplans-parent-child)
    - [5.13.3 FP-US-03: Search FinancialPlans (PARENT, CHILD)](#5133-fp-us-03-search-financialplans-parent-child)
    - [5.13.4 FP-US-04: View a FinancialPlan (PARENT, CHILD)](#5134-fp-us-04-view-a-financialplan-parent-child)
    - [5.13.5 FP-US-05: Update a FinancialPlan (PARENT, CHILD)](#5135-fp-us-05-update-a-financialplan-parent-child)
    - [5.13.6 FP-US-06: Delete a FinancialPlan (PARENT, CHILD)](#5136-fp-us-06-delete-a-financialplan-parent-child)
    - [5.13.7 FP-US-07: Compare a FinancialPlan against Actual Results (PARENT, CHILD)](#5137-fp-us-07-compare-a-financialplan-against-actual-results-parent-child)
    - [5.13.8 FP-US-08: Project the Future Financial Position (PARENT, CHILD)](#5138-fp-us-08-project-the-future-financial-position-parent-child)
    - [5.13.9 FP-US-09: Compare Financial Scenarios (PARENT, CHILD)](#5139-fp-us-09-compare-financial-scenarios-parent-child)
  - [5.14 Notification Handling (NH)](#514-notification-handling-nh)
    - [5.14.1 NH-US-01: View the list of Notifications (PARENT, CHILD)](#5141-nh-us-01-view-the-list-of-notifications-parent-child)
    - [5.14.2 NH-US-02: Search Notifications (PARENT, CHILD)](#5142-nh-us-02-search-notifications-parent-child)
    - [5.14.3 NH-US-03: View a Notification (PARENT, CHILD)](#5143-nh-us-03-view-a-notification-parent-child)
    - [5.14.4 NH-US-04: Dismiss a Notification (PARENT, CHILD)](#5144-nh-us-04-dismiss-a-notification-parent-child)
    - [5.14.5 NH-US-05: Mark a Notification as Read (PARENT, CHILD)](#5145-nh-us-05-mark-a-notification-as-read-parent-child)
    - [5.14.6 NH-US-06: Mark a Notification as Unread (PARENT, CHILD)](#5146-nh-us-06-mark-a-notification-as-unread-parent-child)
    - [5.14.7 NH-US-07: Manage Notification Preferences (PARENT, CHILD)](#5147-nh-us-07-manage-notification-preferences-parent-child)
  - [5.15 Import and Export (IE)](#515-import-and-export-ie)
    - [5.15.1 IE-US-01: Import Financial Data from a File (PARENT, CHILD)](#5151-ie-us-01-import-financial-data-from-a-file-parent-child)
    - [5.15.2 IE-US-02: Review and Confirm an Import (PARENT, CHILD)](#5152-ie-us-02-review-and-confirm-an-import-parent-child)
    - [5.15.3 IE-US-03: Export Financial Data (PARENT, CHILD)](#5153-ie-us-03-export-financial-data-parent-child)
    - [5.15.4 IE-US-04: Export a Financial Report (PARENT, CHILD)](#5154-ie-us-04-export-a-financial-report-parent-child)
    - [5.15.5 IE-US-05: Import from Another Finance Application or a Spreadsheet Template (PARENT, CHILD)](#5155-ie-us-05-import-from-another-finance-application-or-a-spreadsheet-template-parent-child)
  - [5.16 AI Data Capture (ADC)](#516-ai-data-capture-adc)
    - [5.16.1 ADC-US-01: Capture a Transaction from a Natural-Language Description (PARENT, CHILD) [MVP]](#5161-adc-us-01-capture-a-transaction-from-a-natural-language-description-parent-child-mvp)
    - [5.16.2 ADC-US-02: Capture a Transaction from Voice Input (PARENT, CHILD)](#5162-adc-us-02-capture-a-transaction-from-voice-input-parent-child)
    - [5.16.3 ADC-US-03: Capture a Transaction from a Receipt Image (PARENT, CHILD) [MVP]](#5163-adc-us-03-capture-a-transaction-from-a-receipt-image-parent-child-mvp)
    - [5.16.4 ADC-US-04: Capture Transactions from a Financial Document (PARENT, CHILD)](#5164-adc-us-04-capture-transactions-from-a-financial-document-parent-child)
    - [5.16.5 ADC-US-05: List Pending TransactionDrafts (PARENT, CHILD)](#5165-adc-us-05-list-pending-transactiondrafts-parent-child)
    - [5.16.6 ADC-US-06: Review and Confirm a TransactionDraft (PARENT, CHILD) [MVP]](#5166-adc-us-06-review-and-confirm-a-transactiondraft-parent-child-mvp)
    - [5.16.7 ADC-US-07: Give Feedback on a Suggestion (PARENT, CHILD)](#5167-adc-us-07-give-feedback-on-a-suggestion-parent-child)
    - [5.16.8 ADC-US-08: Capture a Transaction from a Bank Notification (PARENT, CHILD) [MVP]](#5168-adc-us-08-capture-a-transaction-from-a-bank-notification-parent-child-mvp)
  - [5.17 Financial Insights (FI)](#517-financial-insights-fi)
    - [5.17.1 FI-US-01: List My FinancialInsights (PARENT, CHILD)](#5171-fi-us-01-list-my-financialinsights-parent-child)
    - [5.17.2 FI-US-02: Search FinancialInsights (PARENT, CHILD)](#5172-fi-us-02-search-financialinsights-parent-child)
    - [5.17.3 FI-US-03: View a FinancialInsight's Explanation (PARENT, CHILD)](#5173-fi-us-03-view-a-financialinsights-explanation-parent-child)
    - [5.17.4 FI-US-04: Dismiss a FinancialInsight (PARENT, CHILD)](#5174-fi-us-04-dismiss-a-financialinsight-parent-child)
    - [5.17.5 FI-US-05: Get Notified of a Proactive FinancialInsight (PARENT, CHILD)](#5175-fi-us-05-get-notified-of-a-proactive-financialinsight-parent-child)
    - [5.17.6 FI-US-06: Rate a FinancialInsight (PARENT, CHILD)](#5176-fi-us-06-rate-a-financialinsight-parent-child)
    - [5.17.7 FI-US-07: View Family-wide FinancialInsights (PARENT)](#5177-fi-us-07-view-family-wide-financialinsights-parent)
  - [5.18 AI Financial Assistant (AFA)](#518-ai-financial-assistant-afa)
    - [5.18.1 AFA-US-01: Ask the AI Financial Assistant about My Finances (PARENT, CHILD)](#5181-afa-us-01-ask-the-ai-financial-assistant-about-my-finances-parent-child)
    - [5.18.2 AFA-US-02: List My AssistantConversations (PARENT, CHILD)](#5182-afa-us-02-list-my-assistantconversations-parent-child)
    - [5.18.3 AFA-US-03: Search AssistantConversations (PARENT, CHILD)](#5183-afa-us-03-search-assistantconversations-parent-child)
    - [5.18.4 AFA-US-04: View an AssistantConversation (PARENT, CHILD)](#5184-afa-us-04-view-an-assistantconversation-parent-child)
    - [5.18.5 AFA-US-05: Delete an AssistantConversation (PARENT, CHILD)](#5185-afa-us-05-delete-an-assistantconversation-parent-child)
    - [5.18.6 AFA-US-06: Evaluate a Scenario with the AI Financial Assistant (PARENT, CHILD)](#5186-afa-us-06-evaluate-a-scenario-with-the-ai-financial-assistant-parent-child)
    - [5.18.7 AFA-US-07: Prepare a Financial Activity with the AI Financial Assistant (PARENT, CHILD)](#5187-afa-us-07-prepare-a-financial-activity-with-the-ai-financial-assistant-parent-child)
  - [5.19 Financial Reporting (RPT)](#519-financial-reporting-rpt)
    - [5.19.1 RPT-US-01: View the Summary Report (PARENT, CHILD)](#5191-rpt-us-01-view-the-summary-report-parent-child)
    - [5.19.2 RPT-US-02: View Income Report (PARENT, CHILD)](#5192-rpt-us-02-view-income-report-parent-child)
    - [5.19.3 RPT-US-03: View Expense Report (PARENT, CHILD)](#5193-rpt-us-03-view-expense-report-parent-child)
    - [5.19.4 RPT-US-04: Filter Reports by Date (PARENT, CHILD)](#5194-rpt-us-04-filter-reports-by-date-parent-child)
    - [5.19.5 RPT-US-05: Filter Reports by Member, Wallet, or Category (PARENT, CHILD)](#5195-rpt-us-05-filter-reports-by-member-wallet-or-category-parent-child)
    - [5.19.6 RPT-US-06: View the Net Worth Report (PARENT, CHILD)](#5196-rpt-us-06-view-the-net-worth-report-parent-child)
    - [5.19.7 RPT-US-07: View the Cash Flow Report (PARENT, CHILD)](#5197-rpt-us-07-view-the-cash-flow-report-parent-child)
    - [5.19.8 RPT-US-08: View Consolidated Family Reports (PARENT)](#5198-rpt-us-08-view-consolidated-family-reports-parent)
  - [5.20 Dashboard (DB)](#520-dashboard-db)
    - [5.20.1 DB-US-01: View the Dashboard (PARENT, CHILD) [MVP]](#5201-db-us-01-view-the-dashboard-parent-child-mvp)
    - [5.20.2 DB-US-02: Filter the Dashboard by Date Range (PARENT, CHILD)](#5202-db-us-02-filter-the-dashboard-by-date-range-parent-child)
    - [5.20.3 DB-US-03: Navigate from a Dashboard Summary to its Detail Screen (PARENT, CHILD)](#5203-db-us-03-navigate-from-a-dashboard-summary-to-its-detail-screen-parent-child)
    - [5.20.4 DB-US-04: View the Consolidated Family Dashboard (PARENT)](#5204-db-us-04-view-the-consolidated-family-dashboard-parent)
- [6. API Design](#6-api-design)
  - [6.1 API Design Standards](#61-api-design-standards)
  - [6.2 Data Transfer Objects (DTOs) & Domain Mapping](#62-data-transfer-objects-dtos--domain-mapping)
    - [6.2.1 DTO Registry](#621-dto-registry)
    - [6.2.2 Field-Level Mapping](#622-field-level-mapping)
  - [6.3 API Index](#63-api-index)
  - [6.4 API Specification](#64-api-specification)
    - [6.4.1 POST /wallets](#641-post-wallets)
    - [6.4.2 GET /wallets](#642-get-wallets)
    - [6.4.3 GET `/wallets/{id}`](#643-get-walletsid)
    - [6.4.4 POST /categories](#644-post-categories)
    - [6.4.5 POST /budgets](#645-post-budgets)
    - [6.4.6 POST /transactions](#646-post-transactions)
  - [6.5 API → User Story Traceability](#65-api--user-story-traceability)
  - [6.6 Error Response Catalog](#66-error-response-catalog)
- [7. Security Design](#7-security-design)
  - [7.1 User Authentication](#71-user-authentication)
  - [7.2 User Authorization](#72-user-authorization)
  - [7.3 Threat Modeling](#73-threat-modeling)
  - [7.4 Data Protection](#74-data-protection)
  - [7.5 Secret Management](#75-secret-management)
- [8. Non-Functional Requirements (NFR)](#8-non-functional-requirements-nfr)
- [9. Design Decisions and Tradeoffs (DDT)](#9-design-decisions-and-tradeoffs-ddt)
  - [9.1 Architecture Decisions](#91-architecture-decisions)
    - [9.1.1 Technology Stack](#911-technology-stack)
    - [9.1.2 Architecture Style](#912-architecture-style)
    - [9.1.3 Multi-Tenancy Model](#913-multi-tenancy-model)
    - [9.1.4 Authentication Mechanism](#914-authentication-mechanism)
    - [9.1.5 AI Capability Approach Selection](#915-ai-capability-approach-selection)
    - [9.1.6 Client Platform](#916-client-platform)
    - [9.1.7 Deployment and Environments](#917-deployment-and-environments)
  - [9.2 Backend Decisions](#92-backend-decisions)
    - [9.2.1 Money Representation](#921-money-representation)
    - [9.2.2 Primary Keys](#922-primary-keys)
    - [9.2.3 API Contract and Frontend Client Generation](#923-api-contract-and-frontend-client-generation)
    - [9.2.4 Background Jobs](#924-background-jobs)
  - [9.3 Frontend Decisions](#93-frontend-decisions)
    - [9.3.1 Internationalisation](#931-internationalisation)
    - [9.3.2 PWA Tooling](#932-pwa-tooling)
- [10. Product Metrics](#10-product-metrics)
  - [10.1 Purpose](#101-purpose)
  - [10.2 Metric Categories](#102-metric-categories)
  - [10.3 Core Metrics for PFM](#103-core-metrics-for-pfm)
    - [10.3.1 Adoption and Engagement Metrics](#1031-adoption-and-engagement-metrics)
    - [10.3.2 Financial Behavior Improvement Metrics](#1032-financial-behavior-improvement-metrics)
    - [10.3.3 Operational Quality Metrics](#1033-operational-quality-metrics)
    - [10.3.4 Notification and Awareness Metrics](#1034-notification-and-awareness-metrics)
  - [10.4 MVP Metric Measurement Scope](#104-mvp-metric-measurement-scope)
  - [10.5 Privacy and Ethics Considerations](#105-privacy-and-ethics-considerations)
  - [10.6 Technical Observability](#106-technical-observability)
- [11. Future Enhancements](#11-future-enhancements)
- [12. Appendix](#12-appendix)
- [13. External Integrations](#13-external-integrations)

---

## 1. Introduction

### 1.1 Purpose

This document defines the **Software Design Specification (SDS)** for the Family Finance Management (FFM) system (formerly Personal Finance Management, PFM).
The purpose of this document is to describe how the FFM product is designed to satisfy the requirements defined in the SRS, following structures and practices commonly used in real-world software projects.

### 1.2 Scope

This SDS describes the design of the FFM product as a whole, independent of a specific release: a multi-tenant service in which each Family is an independent Tenant and an Individual is a one-Member Family (SRS §1.2), including its AI capabilities (SRS §3.16–§3.18). The design is intended to evolve across multiple releases.
Within this course, learners will implement an MVP subset of this design for learning purposes, while the SDS remains the reference design for future extensions.

> **Redesign status:** §1, §5, and §9 reflect FFM (SRS) and the stack in §9.1.1; §4.3 names that stack. §2 Technical Domain Model, the rest of §4 Architecture Design, §6 API Design, and §10 Product Metrics still describe the PFM-era single-household design (Django, per-User ownership) and are redesigned as FFM stories reach the Design step.

### 1.3 Assumptions and Constraints

#### 1.3.1 Assumptions

- Users enter financial data manually, import it from supported files, or capture it with AI assistance and confirm it (SRS §3.15, §3.16).
- The system is initially implemented as a Monolith serving all Families from one deployment, with Tenant isolation enforced in the application (SRS BR-24).
- The production target is an internet-hosted service; the home LAN remains the development and QC environment (SRS §1.3.1).
- The design supports incremental growth across releases.

#### 1.3.2 Constraints

- Live banking, market data, and exchange-rate integrations are not required (SRS §1.6).
- Account registration, invitations, and recovery depend on an external email delivery service; AI capabilities depend on an external AI service (SRS §8.1).
- AI-generated data never changes a financial record without explicit User confirmation (SRS BR-34).
- Implementation code is not included in this document.

### 1.4 Definitions and Acronyms

| Term | Definition |
|------|------------|
| SDS | Software Design Specification |
| SRS | Software Requirements Specification |
| FFM | Family Finance Management — the product (formerly PFM) |
| PFM | Personal Finance Management — the product's former name and single-household scope |
| Tenant | An isolated customer space; in FFM, each Family (SRS §1.4) |
| US | User Story |
| DDT | Design Decisions and Tradeoffs — the cross-cutting design decisions recorded in §9 |
| PWA | Progressive Web App — a web application that can be installed on a phone or desktop and opened like an app |
| RLS | Row-Level Security — PostgreSQL policies that limit which rows a database session can see (§9.1.3) |
| LLM | Large Language Model — the GenAI model behind AI capture and the Assistant (§9.1.5) |
| API | Application Programming Interface |
| AI | Artificial Intelligence |
| Classic AI | Predictive / statistical machine learning trained for a narrow task (e.g. classification, regression, anomaly detection, time-series forecasting) |
| GenAI | Generative AI — large language and multimodal models that understand and generate text, speech, or images |
| Agentic AI | An AI system that plans and carries out multi-step tasks by calling tools (e.g. FFM APIs) toward a goal, within guardrails such as User confirmation |

### 1.5 Related Documents


| Document | Location | Purpose |
|----------|----------|---------|
| SRS | [SRS.md](SRS.md) | Software Requirements Specification — product requirements, Conceptual Domain Model, and Features/User Stories this design implements |
| RUNBOOK | [RUNBOOK.md](RUNBOOK.md) | Operational guide — setup, deployment, troubleshooting |

---

## 2. Technical Domain Model

> This section is the **technical implementation** of the Conceptual Domain Model in **SRS §2**.

> Every **Domain Entity** in SRS §2.2 MUST have a corresponding **Domain Object** here. Any class introduced
> for purely technical reasons (e.g., audit records, session tokens) must be marked
> "Technical-Only" in §2.0 and has no SRS counterpart.
>
> **Primary Keys, column types, indexes, and FK constraints belong in §4.3.3, not here.**
> Domain Object describe the in-memory shape; the Physical Schema describes storage.
>
> **Sync obligation:** when SRS §2 is amended, this section MUST be updated in the same PR.
> **Last synced with SRS §2:** 08-Oct-2026

This section describes the core business concepts of the PFM domain and their relationships, independent of technical implementation.

### 2.1 Domain Layer Traceability

> Single table that keeps the three representations in sync: **Domain Entity** (SRS) → **Domain Object** (SDS here) →
> **Database Entity** (SDS §4.3.3 below). A reviewer should be able to verify all three columns in one glance.
> Any mismatch between this table and the actual codebase is a spec violation.

| SRS Domain Entity | SDS Domain Object | SDS §4.3.3 Database Entity | Notes |
|-----------------|------------------------|----------------------------------|-------|
| User | `User` | `users` | Aggregate Root; implemented as `users.User` (adds `full_name` and the `roles` many-to-many) |
| Wallet | `Wallet` | `wallets` | Aggregate Root; FK → `users` |
| Transaction | `Transaction` | `transactions` | FK → `wallets`, optional FK → `categories`, optional FK → `financial_goals` |
| Category | `Category` | `categories` | Aggregate Root; nullable self-referencing FK → `categories.id` (parent) |
| Budget | `Budget` | `budgets` | FK → `wallets`; many-to-many with `categories` via join table |
| FinancialGoal | `FinancialGoal` | `financial_goals` | Aggregate Root; FK → `users` |
| InvestmentPortfolio | `InvestmentPortfolio` | `investment_portfolios` | 1:1 with `users`; FK → `users` |
| Holding | `Holding` | `holdings` | FK → `investment_portfolios`, FK → `assets` |
| Asset | `Asset` | `assets` | Shared reference; no FK to user-owned entities |
| Notification | `Notification` | `notifications` | FK → `users` |
| — (SRS §1.5 Roles and Actors) | `Role` | `roles` | Shared reference/lookup; no SRS §2.2 Domain Entity counterpart — added to model ADMIN/USER as data (§2.2.11); implemented as `roles.Role`, seeded by migration |
| — | — | `budget_categories` | Technical-only join table for Budget ↔ Category many-to-many (SRS §2.3) |
| — | — | `user_roles` | Technical-only join table for User ↔ Role many-to-many (§2.3.14); implemented as `users.User.roles` with `db_table = 'user_roles'` |

### 2.2 Domain Object

> **Anemic Domain Objects** — data shape only. Business logic lives in the Service Layer (§4.3.2).
> Use language-agnostic types: `string`, `int`, `bool`, `datetime`, `uuid`, `enum`, `list[T]`.
> Do **not** include DB types (`VARCHAR`, `BIGINT`), PKs, or indexes here.

#### 2.2.1 User

> **SRS Entity:** User
> **Type:** Aggregate Root

| Attribute | Type | Nullable | Description |
|-----------|------|----------|-------------|
| `id` | `uuid` | No | Unique identifier |
| `full_name` | `string` | No | Family member's display name |
| `email` | `string` | No | Login identifier; unique across the system |
| `created_at` | `datetime` | No | When the ADMIN created the account |
| `is_active` | `bool` | No | Whether the User may authenticate (UM-US-05); `true` at creation — see §2.4 |

> A User's permissions come from its `Role`s (§2.2.11), not a single field here — SRS §1.5 explicitly allows one person to hold both ADMIN and USER simultaneously (e.g. the family member who administers the app also uses it as a USER), so `User ↔ Role` is modeled as many-to-many (§2.3.14).

#### 2.2.2 Wallet

> **SRS Entity:** Wallet
> **Type:** Aggregate Root

| Attribute | Type | Nullable | Description |
|-----------|------|----------|-------------|
| `id` | `uuid` | No | Unique identifier |
| `name` | `string` | No | User-facing wallet name (e.g. "Checking") |
| `type` | `enum` (`CASH`, `BANK`, `E_WALLET`) | No | Kind of financial account represented |
| `currency` | `string` | No | Currency code the balance is denominated in |
| `current_balance` | `decimal` | No | Running balance, maintained as Transactions are recorded |
| `is_default` | `bool` | No | Whether this is the User's default Wallet for new Transactions |

#### 2.2.3 Category

> **SRS Entity:** Category
> **Type:** Entity

| Attribute | Type | Nullable | Description |
|-----------|------|----------|-------------|
| `id` | `uuid` | No | Unique identifier |
| `name` | `string` | No | User-facing category label (e.g. "Food & Dining") |
| `applicable_type` | `enum` (`INCOME`, `EXPENSE`, `BOTH`) | No | Restricts which Transaction types may use this Category |

#### 2.2.4 Budget

> **SRS Entity:** Budget
> **Type:** Entity

| Attribute | Type | Nullable | Description |
|-----------|------|----------|-------------|
| `id` | `uuid` | No | Unique identifier |
| `period` | `enum` (`MONTHLY`) | No | Recurring period the limit applies to; extensible to `WEEKLY`/`YEARLY` in later releases |
| `limit_amount` | `decimal` | No | Maximum spend allowed for the period |
| `total_spent` | `decimal` | No | Sum of Transactions against the Budget's scoped Categories for the current period (derived) |
| `remaining_amount` | `decimal` | No | `limit_amount - total_spent` (derived) |

#### 2.2.5 Transaction

> **SRS Entity:** Transaction
> **Type:** Entity

| Attribute | Type | Nullable | Description |
|-----------|------|----------|-------------|
| `id` | `uuid` | No | Unique identifier |
| `type` | `enum` (`INCOME`, `EXPENSE`) | No | Whether the Transaction adds to or subtracts from the Wallet balance |
| `amount` | `decimal` | No | Must be greater than 0 |
| `date` | `datetime` | No | When the financial event occurred |
| `note` | `string` | Yes | Optional free-text memo |

#### 2.2.6 FinancialGoal

> **SRS Entity:** FinancialGoal
> **Type:** Entity

| Attribute | Type | Nullable | Description |
|-----------|------|----------|-------------|
| `id` | `uuid` | No | Unique identifier |
| `name` | `string` | No | User-facing goal name (e.g. "Emergency Fund") |
| `target_amount` | `decimal` | No | Monetary target the User is saving/spending toward |
| `target_date` | `datetime` | No | Deadline the User set for reaching the goal |
| `current_progress_amount` | `decimal` | No | Derived from Transactions linked to this Goal |
| `status` | `enum` (`OPEN`, `CLOSED`) | No | Lifecycle state — see §2.4 |

#### 2.2.7 InvestmentPortfolio

> **SRS Entity:** InvestmentPortfolio
> **Type:** Aggregate Root

| Attribute | Type | Nullable | Description |
|-----------|------|----------|-------------|
| `id` | `uuid` | No | Unique identifier |
| `name` | `string` | No | User-facing portfolio name (e.g. "My Portfolio") |
| `total_current_value` | `decimal` | No | Sum of `current_value` across all Holdings (derived) |

> **Note:** SRS US-09-02 ("Update the InvestmentPortfolio Settings") does not itemize which settings are configurable; concrete settings fields are TBD in a future release once that scope is defined.

#### 2.2.8 Asset

> **SRS Entity:** Asset
> **Type:** Entity (shared reference — system-level, ADMIN-managed; see §5.9 Asset Management. Not owned by any `user_id`, unlike every other non-lookup Domain Object in this section)

| Attribute | Type | Nullable | Description |
|-----------|------|----------|-------------|
| `id` | `uuid` | No | Unique identifier |
| `name` | `string` | No | Full name of the tradable/investable instrument |
| `ticker_symbol` | `string` | No | Short trading symbol (e.g. "AAPL") |
| `asset_type` | `enum` (`STOCK`, `FUND`, `CRYPTO`) | No | Extensible; SRS §2.2 lists these as examples |
| `current_market_price` | `decimal` | No | Manually maintained — no live market data feed (SRS §1.6 Out of Scope) |

#### 2.2.9 Holding

> **SRS Entity:** Holding
> **Type:** Entity

| Attribute | Type | Nullable | Description |
|-----------|------|----------|-------------|
| `id` | `uuid` | No | Unique identifier |
| `quantity` | `decimal` | No | Units of the Asset held |
| `purchase_price` | `decimal` | No | Price per unit at time of purchase |
| `current_value` | `decimal` | No | `quantity × Asset.current_market_price` (derived) |

#### 2.2.10 Notification

> **SRS Entity:** Notification
> **Type:** Entity

| Attribute | Type | Nullable | Description |
|-----------|------|----------|-------------|
| `id` | `uuid` | No | Unique identifier |
| `message_content` | `string` | No | Human-readable notification text |
| `notification_type` | `enum` (`BUDGET_ALERT`, `GOAL_PROGRESS`, `SYSTEM`) | No | Extensible; SRS gives "budget limit reached" as the canonical example |
| `is_read` | `bool` | No | Whether the User has viewed the Notification — see §2.4 |
| `triggered_at` | `datetime` | No | When the underlying condition/event fired |

#### 2.2.11 Role

> **SRS Entity:** — (no dedicated §2.2 Domain Entity; models the ADMIN/USER roles described in SRS §1.5 Roles and Actors as data, rather than as a fixed field, so a User can hold more than one)
> **Type:** Entity (shared reference / lookup)

| Attribute | Type | Nullable | Description |
|-----------|------|----------|-------------|
| `id` | `uuid` | No | Unique identifier |
| `code` | `enum` (`ADMIN`, `USER`) | No | The role a User can hold — see §2.3.14 |

### 2.3 Domain Object Relationships

> Documentation of how Domain Objects reference each other in memory/code.
> Derived from SRS §2.3 Entity Relationship and Cardinality.

#### 2.3.1 User – Wallet
- **Relationship Type:** Composition (Owner)
- **Cardinality:** 1..1 (User) to 0..n (Wallet)
- **Navigation:** Unidirectional (Wallet → User)
- **Implementation:** `Wallet.user_id` (Foreign Key ID only); Users' Wallets are loaded via `WalletRepository.find_by_user_id`, not an in-memory collection on `User`

#### 2.3.2 User – InvestmentPortfolio
- **Relationship Type:** Composition (Owner)
- **Cardinality:** 1..1 (User) to 1..1 (InvestmentPortfolio)
- **Navigation:** Unidirectional (InvestmentPortfolio → User)
- **Implementation:** `InvestmentPortfolio.user_id` (Foreign Key ID only); created when the ADMIN creates the User account (UM-US-01)

#### 2.3.3 User – Notification
- **Relationship Type:** Composition (Owner)
- **Cardinality:** 1..1 (User) to 0..n (Notification)
- **Navigation:** Unidirectional (Notification → User)
- **Implementation:** `Notification.user_id` (Foreign Key ID only)

#### 2.3.4 User – FinancialGoal
- **Relationship Type:** Composition (Owner)
- **Cardinality:** 1..1 (User) to 0..n (FinancialGoal)
- **Navigation:** Unidirectional (FinancialGoal → User)
- **Implementation:** `FinancialGoal.user_id` (Foreign Key ID only)

#### 2.3.5 User – Category
- **Relationship Type:** Composition (Owner)
- **Cardinality:** 1..1 (User) to 0..n (Category)
- **Navigation:** Unidirectional (Category → User)
- **Implementation:** `Category.user_id` (Foreign Key ID only); Categories are never shared across Users (BR-06)

#### 2.3.6 Wallet – Transaction
- **Relationship Type:** Composition (Owner)
- **Cardinality:** 1..1 (Wallet) to 0..n (Transaction)
- **Navigation:** Unidirectional (Transaction → Wallet)
- **Implementation:** `Transaction.wallet_id` (Foreign Key ID only)

#### 2.3.7 Wallet – Budget
- **Relationship Type:** Composition (Owner)
- **Cardinality:** 1..1 (Wallet) to 0..n (Budget)
- **Navigation:** Unidirectional (Budget → Wallet)
- **Implementation:** `Budget.wallet_id` (Foreign Key ID only)

#### 2.3.8 InvestmentPortfolio – Holding
- **Relationship Type:** Composition (Owner)
- **Cardinality:** 1..1 (InvestmentPortfolio) to 0..n (Holding)
- **Navigation:** Unidirectional (Holding → InvestmentPortfolio)
- **Implementation:** `Holding.investment_portfolio_id` (Foreign Key ID only)

#### 2.3.9 Holding – Asset
- **Relationship Type:** Aggregation (Reference)
- **Cardinality:** 0..n (Holding) to 1..1 (Asset)
- **Navigation:** Unidirectional (Holding → Asset)
- **Implementation:** `Holding.asset_id` (Foreign Key ID only); deleting a Holding never affects the referenced Asset. Conversely, `assets` cannot be deleted while referenced by any `holdings` row (no `ON DELETE` clause on `holdings.asset_id` — defaults to `RESTRICT`; BR-18, AM-US-06)

#### 2.3.10 Transaction – Category
- **Relationship Type:** Aggregation (Reference)
- **Cardinality:** 0..n (Transaction) to 0..1 (Category)
- **Navigation:** Unidirectional (Transaction → Category)
- **Implementation:** Nullable `Transaction.category_id`; deleting a Category sets it to `null` rather than deleting the Transaction (BR-05)

#### 2.3.11 Transaction – FinancialGoal
- **Relationship Type:** Aggregation (Reference)
- **Cardinality:** 0..n (Transaction) to 0..1 (FinancialGoal)
- **Navigation:** Unidirectional (Transaction → FinancialGoal)
- **Implementation:** Nullable `Transaction.financial_goal_id`; used to derive `FinancialGoal.current_progress_amount` (BR-10)

#### 2.3.12 Budget – Category
- **Relationship Type:** Aggregation (Reference)
- **Cardinality:** 0..n (Budget) to 0..n (Category)
- **Navigation:** Unidirectional (Budget → Category)
- **Implementation:** `List<uuid>` of `category_id`s via the technical-only `budget_categories` join table (§2.1); deleting a Category does not delete the Budget (BR-07, BR-08)

#### 2.3.13 Category – Category (parent)
- **Relationship Type:** Aggregation (Reference)
- **Cardinality:** 0..n (child Category) to 0..1 (parent Category)
- **Navigation:** Bidirectional (`Category.parent_id` nullable; parent's children listed via `CategoryRepository.find_by_parent_id`)
- **Implementation:** Nullable self-referencing `Category.parent_id`; a Category's parent MUST belong to the same User as the child (BR-06)

#### 2.3.14 User – Role
- **Relationship Type:** Aggregation (Reference), many-to-many
- **Cardinality:** 0..n (User) to 0..n (Role)
- **Navigation:** Unidirectional (User → Role) — authorization checks need "does this User have Role X"; no feature requires listing all Users for a given Role
- **Implementation:** `List<uuid>` of `role_id`s via the technical-only `user_roles` join table (§2.1); a User with both the ADMIN and USER rows can create/manage other Users AND independently manage their own Wallets/Transactions/etc. (SRS §1.5)

### 2.4 Domain Object State Transition Diagram (STD)
> Document transitions for objects with a `status` field.
> Of the ten Domain Objects in §2.2, `User`, `FinancialGoal`, and `Notification` carry an explicit status field; the rest are stateless (create/update/delete only).

#### User State Transition Diagram

```text
(created) ──────────────────► ACTIVE ──► INACTIVE
```

| State | Meaning | Transitions to |
|-------|---------|----------------|
| ACTIVE | The User can authenticate and use the System normally (`is_active = true`) | INACTIVE |
| INACTIVE | The ADMIN has deactivated the User (UM-US-05; BR-16); login is rejected, but all of the User's Wallets, Transactions, Budgets, Goals, InvestmentPortfolio, and Notifications remain intact. Terminal for now — SRS does not yet define a reactivation flow (same terminal-state convention as `FinancialGoal.CLOSED` below) | — |

> Permanent deletion (UM-US-06; BR-17) is a separate, non-reversible operation gated on `INACTIVE` — it removes the row entirely rather than transitioning to a further state, so it is not shown as a node on this diagram.

#### FinancialGoal State Transition Diagram

```text
(created) ──────────────────► OPEN ──► CLOSED
```

| State | Meaning | Transitions to |
|-------|---------|----------------|
| OPEN | The Goal is actively tracked; Transactions may be linked to it and `current_progress_amount` keeps accruing (FG-US-01 → FG-US-04) | CLOSED |
| CLOSED | The User has marked the Goal as done (FG-US-06); progress is frozen and no further Transactions may be linked to it. Terminal — SRS does not define a reopen flow | — |

#### Notification State Transition Diagram

```text
(created) ──────────────────► UNREAD ⇄ READ
```

| State | Meaning | Transitions to |
|-------|---------|----------------|
| UNREAD | The Notification has been generated, or the User has explicitly flagged it for follow-up again (NH-US-06), with `is_read = false`; counts toward unread badges in NH-US-01 | READ |
| READ | The User has viewed the Notification (NH-US-05/NH-US-03) or opened it, setting `is_read = true` | UNREAD (NH-US-06) |

> Dismissing a Notification (NH-US-04) is a separate, non-reversible delete operation — it removes the row entirely rather than transitioning to a further state, so it is not shown as a node on this diagram (same convention as User deletion, §2.4 above).

---

## 3. UI Design

### 3.1 UI / UX Principles

> Operationalizes the UXR goals in SRS §5 (Clarity, Fast Onboarding, Immediate Feedback) as concrete design principles, informed by common usability heuristics (Nielsen) and the patterns already established in the wireframes (§3.2).

| Principle | Applied as |
|-----------|-----------|
| **Clarity over density** (SRS §5.1) | Each screen focuses on one Feature; key numbers (balances, totals, budget progress) are shown as large, high-contrast figures rather than buried in dense tables |
| **Consistency & standards** | A fixed left sidebar lists all Features in the same order/icons on every screen; primary actions always sit as an orange button in the top-right of the content area (e.g. "+ New Wallet", "+ New Transaction") |
| **Recognition over recall** | Category/type is always shown with a matching icon + color (e.g. Expense = red/orange, Income = green), so Users scan visually instead of reading labels |
| **Immediate feedback** (SRS §5.3) | Actions (create/update/delete) surface an inline confirmation or validation message next to the field, and updated balances/progress bars re-render without a full page reload |
| **Fast onboarding** (SRS §5.2) | The Dashboard is the landing screen after login and surfaces the minimum a first-time User needs (balances, goals, recent activity) before they must navigate elsewhere |
| **Error prevention over error messages** | Destructive actions (delete Wallet/Category/Budget/Transaction) require an explicit icon-triggered action, not a swipe or accidental click; forms validate required fields before submission (e.g. SS-US-01, TM-US-01 acceptance criteria) |
| **Progressive disclosure** | List screens (Wallets, Categories, Budgets, Transactions) show summary rows with an edit/delete affordance; full detail/edit forms open in a secondary view rather than inline |
| **Visual hierarchy via color semantics** | Green/orange/red/blue are used consistently for income, budget-warning, expense/overspend, and neutral/informational states respectively, across Dashboard, Budget Management, and Financial Reporting |

### 3.2 Wireframes — UI / UX

> Low-fidelity mockups for the 6 MVP screens, stored under [`ui/`](ui/). Each maps to one Feature from §5.

#### Dashboard (DB)

![Dashboard](ui/Dashboard.png)

Landing page after login: Total Income / Total Expense / Total Saving cards, Goals progress bars, a 12-month Income vs. Expense activity graph, and a Recent Transactions list.

#### Wallet Management (WM)

![Wallet Management](ui/Wallet%20Management.png)

Table of the User's Wallets (name, type, balance) with inline edit/delete actions and "+ New Wallet" / "+ New Transaction" shortcuts.

#### Category Management (CM)

![Category Management](ui/Category%20Management.png)

Table of Categories with a type badge (Income/Expense), description, and inline edit/delete actions.

#### Budget Management (BM)

![Budget Management](ui/Budget%20Management.png)

Table of Budgets per Category showing limit, spent-to-date, and a progress bar whose fill color signals how close the Budget is to its limit.

#### Transaction Management (TM)

![Transaction Management](ui/Transaction%20Management.png)

Filterable (Wallet, date range) list of Transactions with date, category, signed amount (+/-), wallet, and note.

#### Financial Reporting (RPT)

![Financial Reporting](ui/Financia%20Reporting.png)

Date-range report combining an Expense-vs-Income pie chart, a Cash Flow bar chart, and summary tiles (Total Income, Total Expenses, Net Income, Largest Expense).

> **Navigation shell:** all 6 screens share the same left sidebar (Dashboard, Wallet Management, Category Management, Budget Management, Transaction Management, Financial Reporting, Log out) and top-right user identity badge, establishing the consistency principle in §3.1.

---

## 4. Architecture Design

This chapter describes the system architecture using multiple architectural views, a common industry practice to ensure different stakeholders can understand the system from different perspectives.

This SDS explicitly uses:
- **C4 Model** to visualize system structure at different levels
- **"4+1 Views" Model** to organize architectural views

The following tools are recommended to create and maintain architectural diagrams:
- **draw.io (diagrams.net)** – supports all "4+1 Views" and C4 diagrams using free-form notation
- **PlantUML** – for text-based diagrams and version control

### 4.1 System Context

*(C4 Model – System Context Diagram)*

The PFM provides personal finance management capabilities to individual users.
- **Primary actors:** End Users
- **External systems:** None (initially)

This view defines the system boundary and its interaction with external actors.

### 4.2 Logical View

*("4+1 Views" Model – Logical View)*

At a logical level, the PFM system consists of the following major functional areas (SRS §7 Feature-level Release table):
1. System Security
2. User Management
3. Wallet Management
4. Category Management
5. Budget Management
6. Transaction Management
7. Financial Reporting
8. FinancialGoal
9. Asset Management (system-level, ADMIN-managed shared reference data — §7.9)
10. InvestmentPortfolio
11. Notification Handling
12. Dashboard

This view focuses on responsibilities and separation of concerns, not implementation details.

### 4.3 Development View

*("4+1 Views" Model – Development View)*

#### 4.3.1 Frontend Architecture

**Technology Stack**

| Phase | Stack |
|-------|-------|
| POC | Flet/PyQt6|
| MVP | React 19 · TypeScript · Vite PWA · TanStack Query · Tailwind CSS v4 (§9.1.1, §9.1.6) |
| Releases | TBD |

#### 4.3.2 Backend Architecture (Service Layer)

The backend is organized as **router → service → SQLAlchemy session**, with Pydantic schemas as the DTO boundary (constitution § Layered Architecture, AR-01..06); there is no separate repository layer.

**Technology Stack**

| Phase | Stack |
|-------|-------|
| POC | Python - CSV |
| MVP | FastAPI · Pydantic v2 · SQLAlchemy 2 (async) · Alembic · PostgreSQL 16 (§9.1.1) |
| Releases | TBD |

**Code organization** (constitution Technical Principle II):
- `backend/app/<package>/` — one package per Aggregate Root (SDS §2.1), each with `models.py`, `schemas.py`, `service.py`, `router.py`
- `backend/app/core/` — configuration, database session, security, Family scoping, errors, email adapter
- `backend/app/ai/` — the AI service adapter (§9.1.5)
- `backend/tests/<package>/` — tests per package

This view supports maintainability and team collaboration.

> Define the **Transaction Scripts** (Service Classes) that manipulate the Anemic Domain Model.

| Service Name | Responsibility | Managed Entities |
|--------------|----------------|------------------|
| `{Name}Service` | {Business logic description} | {Entities modified} |

#### 4.3.3 Data Design

##### Storage Choices

| Store | Technology | Rationale |
|-------|-----------|-----------|
| Relational | PostgreSQL 16 in every environment (§9.1.1) | ACID transactions for financial writes; exact `NUMERIC` amounts (§9.2.1); Row-Level Security for Tenant isolation (§9.1.3) |
| Cache | None for MVP | No NFR (§8) currently requires sub-second Report latency at MVP scale; revisit Redis for Financial Reporting (RPT) if query load becomes a bottleneck in later Releases |

##### Physical Data Schema (ERD Mapping)

```mermaid
erDiagram
    USERS ||--o{ WALLETS : owns
    USERS ||--|| INVESTMENT_PORTFOLIOS : owns
    USERS ||--o{ NOTIFICATIONS : receives
    USERS ||--o{ FINANCIAL_GOALS : sets
    USERS ||--o{ CATEGORIES : defines
    USERS ||--o{ USER_ROLES : "assigned via"
    ROLES ||--o{ USER_ROLES : "granted via"
    WALLETS ||--o{ TRANSACTIONS : records
    WALLETS ||--o{ BUDGETS : defines
    INVESTMENT_PORTFOLIOS ||--o{ HOLDINGS : contains
    ASSETS ||--o{ HOLDINGS : "referenced by"
    CATEGORIES ||--o{ TRANSACTIONS : classifies
    FINANCIAL_GOALS ||--o{ TRANSACTIONS : "tracked by"
    BUDGETS ||--o{ BUDGET_CATEGORIES : "scoped via"
    CATEGORIES ||--o{ BUDGET_CATEGORIES : scopes

    USERS {
        uuid id PK
        string full_name
        string email UK
        string password_hash
        datetime created_at
        bool is_active
    }
    ROLES {
        uuid id PK
        string code UK
    }
    USER_ROLES {
        uuid user_id PK
        uuid role_id PK
    }
    WALLETS {
        uuid id PK
        uuid user_id FK
        string name
        string type
        string currency
        decimal current_balance
        bool is_default
    }
    CATEGORIES {
        uuid id PK
        uuid user_id FK
        uuid parent_id FK
        string name
        string applicable_type
    }
    BUDGETS {
        uuid id PK
        uuid wallet_id FK
        string period
        decimal limit_amount
    }
    BUDGET_CATEGORIES {
        uuid budget_id PK
        uuid category_id PK
    }
    TRANSACTIONS {
        uuid id PK
        uuid wallet_id FK
        uuid category_id FK
        uuid financial_goal_id FK
        string type
        decimal amount
        date date
        string note
    }
    FINANCIAL_GOALS {
        uuid id PK
        uuid user_id FK
        string name
        decimal target_amount
        date target_date
        string status
    }
    INVESTMENT_PORTFOLIOS {
        uuid id PK
        uuid user_id UK
        string name
    }
    HOLDINGS {
        uuid id PK
        uuid investment_portfolio_id FK
        uuid asset_id FK
        decimal quantity
        decimal purchase_price
    }
    ASSETS {
        uuid id PK
        string name
        string ticker_symbol UK
        string asset_type
        decimal current_market_price
    }
    NOTIFICATIONS {
        uuid id PK
        uuid user_id FK
        string message_content
        string notification_type
        bool is_read
        datetime triggered_at
    }
```

**Data Integrity Rules**

This section defines business rules and constraints derived from the domain model (SRS §2.4 Business Rules, plus two design-level rules for Role that have no SRS BR counterpart yet).

| Rule | DB-level enforcement |
|------|----------------------|
| BR-01 | `wallets.user_id` is `NOT NULL` FK → `users.id` ON DELETE CASCADE; a Wallet is never reassigned to a different User |
| BR-02 | `wallets.name`, `wallets.type`, `wallets.current_balance` are `NOT NULL` |
| BR-03 | `transactions.amount`, `.type`, `.date` are `NOT NULL`; `transactions.wallet_id` is `NOT NULL` FK ON DELETE CASCADE |
| BR-04 | Not expressible as a plain FK constraint — enforced in `TransactionService`: a Transaction's `category_id` must belong to the same `user_id` that owns its `wallet_id` |
| BR-05 | `transactions.category_id` FK ON DELETE **SET NULL** (not CASCADE) — deleting a Category leaves its Transactions uncategorized |
| BR-06 | `categories.parent_id` self-referencing FK; same-User constraint enforced in `CategoryService` (same reasoning as BR-04) |
| BR-07 | `budgets.wallet_id` is `NOT NULL` FK; at least one `budget_categories` row per Budget is enforced in `BudgetService`, not a DB constraint |
| BR-08 | `total_spent` / `remaining_amount` (§2.2.4) are **not persisted columns** — computed at query time from `transactions` joined via `budget_categories`, avoiding staleness |
| BR-09 | `financial_goals.target_amount`, `.target_date` are `NOT NULL`; `financial_goals.user_id` is `NOT NULL` FK ON DELETE CASCADE |
| BR-10 | `current_progress_amount` (§2.2.6) is **not a persisted column** — computed at query time from `transactions.financial_goal_id` |
| BR-11 | `holdings.asset_id` and `holdings.investment_portfolio_id` are `NOT NULL` FKs; the latter ON DELETE CASCADE |
| BR-12 | Not a DB constraint — every Report query in `ReportService` filters by the authenticated User's own `wallet_id`/`category_id` set |
| BR-13 | Not a DB constraint — every Dashboard query in `DashboardService` is scoped to the authenticated User, same as BR-12 |
| BR-14 | `transactions.financial_goal_id` FK ON DELETE **SET NULL** (already listed below) — deleting a FinancialGoal leaves its previously-linked Transactions unlinked, mirroring BR-05's treatment of Category |
| BR-15 | `assets.current_market_price` is a plain updatable column (no external write path); `holdings.current_value` (§2.2.9) is **not a persisted column** — always computed at query time from `quantity × assets.current_market_price` |
| BR-16 | `users.is_active` `NOT NULL DEFAULT true`; login (SS-US-01, API-SS-01) rejects a User when `is_active = false` via Django's built-in `ModelBackend.user_can_authenticate()`, invoked transparently by `TokenObtainPairSerializer.validate()` — no custom service class, per AR-01/Simplicity Over Premature Scale |
| BR-17 | Not a DB constraint — `UserService.delete_user` (UM-US-06) checks `is_active = false` before issuing the delete; deletion then relies on `ON DELETE CASCADE` FKs (`wallets.user_id`, `categories.user_id`, `financial_goals.user_id`, `investment_portfolios.user_id`, `notifications.user_id`) to remove all owned rows in one transaction (AR-05) |
| *(no SRS BR yet)* | `categories.user_id`, `investment_portfolios.user_id`, and `notifications.user_id` are all `NOT NULL` FK → `users.id` ON DELETE CASCADE (mirrors BR-01/BR-09's treatment of `wallets`/`financial_goals`) — recommend adding a matching BR to SRS §2.4 if this becomes load-bearing beyond BR-17 |
| BR-18 | `holdings.asset_id` is `NOT NULL` FK → `assets.id` with no `ON DELETE` clause (defaults to `RESTRICT`/`NO ACTION`) — the DB rejects deleting a referenced Asset; `AssetService.delete_asset` (AM-US-06) checks for referencing Holdings first and raises a clear business error rather than surfacing the raw FK violation |
| *(no SRS BR yet)* | Partial unique index on `wallets (user_id) WHERE is_default = true` — at most one default Wallet per User; recommend adding a matching BR to SRS §2.4 if this becomes load-bearing |
| *(no SRS BR yet)* | `user_roles` composite PK `(user_id, role_id)` prevents duplicate Role assignment; every User row MUST have at least one linked Role, enforced in `users.services.create_user` at account creation (UM-US-01) |

**Database Design**

This section maps the Domain Model to the physical Database Structure.

> Maps storage to the Domain Object defined in §2.1 and the traceability table in §2.0.
> Every table here MUST have a corresponding row in §2.0. Column names may differ from
> Domain Object attribute names — document the delta in the Notes column.

| Table / Collection | Domain Object (§2.1) | Key columns / fields | Notes |
|-------------------|----------------------|---------------------|-------|
| `users` | `User` | `id UUID PK`, `full_name VARCHAR(150) NOT NULL`, `email VARCHAR(254) NOT NULL UNIQUE`, `password_hash VARCHAR(255) NOT NULL`, `created_at TIMESTAMP NOT NULL DEFAULT now()`, `is_active BOOLEAN NOT NULL DEFAULT true` | `password_hash` is physical-only (§7 Security Design) — no §2.2 Domain Object counterpart; `is_active` backs UM-US-05/BR-16. **Implemented (UM-US-01):** `id` integer PK (known open drift), `username` (Django `AbstractUser`, always set to the email), `email VARCHAR(254) UNIQUE` (API caps input at 150), `full_name VARCHAR(150) NOT NULL DEFAULT ''`, `password VARCHAR(128)` holding the hash, `is_active`, `date_joined` (serialized as `created_at`) |
| `roles` | `Role` | `id UUID PK`, `code VARCHAR(20) NOT NULL UNIQUE CHECK (code IN ('ADMIN','USER'))` | Seeded once via migration (see Migration Strategy). **Implemented:** `id` integer PK, `code VARCHAR(20) UNIQUE` (ADMIN/USER enforced by model choices) |
| `user_roles` | — (technical-only, §2.1) | `user_id UUID FK → users.id`, `role_id UUID FK → roles.id`, `PRIMARY KEY (user_id, role_id)` | Join table for `User ↔ Role` many-to-many (§2.3.14). **Implemented:** Django adds its own integer `id`; the `(user_id, role_id)` pair is unique |
| `wallets` | `Wallet` | `id UUID PK`, `user_id UUID FK → users.id NOT NULL`, `name VARCHAR(100) NOT NULL`, `type VARCHAR(20) NOT NULL CHECK (type IN ('CASH','BANK','E_WALLET'))`, `currency CHAR(3) NOT NULL`, `current_balance DECIMAL(14,2) NOT NULL DEFAULT 0`, `is_default BOOLEAN NOT NULL DEFAULT false` | Index on `user_id`; partial unique index on `(user_id) WHERE is_default` |
| `categories` | `Category` | `id UUID PK`, `user_id UUID FK → users.id NOT NULL`, `parent_id UUID FK → categories.id NULL`, `name VARCHAR(100) NOT NULL`, `applicable_type VARCHAR(10) NOT NULL CHECK (applicable_type IN ('INCOME','EXPENSE','BOTH'))` | Index on `user_id`; self-referencing FK for parent (BR-06) |
| `budgets` | `Budget` | `id UUID PK`, `wallet_id UUID FK → wallets.id NOT NULL`, `period VARCHAR(10) NOT NULL DEFAULT 'MONTHLY'`, `limit_amount DECIMAL(14,2) NOT NULL CHECK (limit_amount > 0)` | `total_spent`/`remaining_amount` (§2.2.4) are computed, not stored (BR-08) |
| `budget_categories` | — (technical-only, §2.1) | `budget_id UUID FK → budgets.id`, `category_id UUID FK → categories.id`, `PRIMARY KEY (budget_id, category_id)` | Join table for `Budget ↔ Category` many-to-many (§2.3.12) |
| `transactions` | `Transaction` | `id UUID PK`, `wallet_id UUID FK → wallets.id NOT NULL`, `category_id UUID FK → categories.id NULL`, `financial_goal_id UUID FK → financial_goals.id NULL`, `type VARCHAR(10) NOT NULL CHECK (type IN ('INCOME','EXPENSE'))`, `amount DECIMAL(14,2) NOT NULL CHECK (amount > 0)`, `date DATE NOT NULL`, `note VARCHAR(500) NULL` | Composite index on `(wallet_id, date)`; `category_id`/`financial_goal_id` ON DELETE SET NULL |
| `financial_goals` | `FinancialGoal` | `id UUID PK`, `user_id UUID FK → users.id NOT NULL`, `name VARCHAR(100) NOT NULL`, `target_amount DECIMAL(14,2) NOT NULL CHECK (target_amount > 0)`, `target_date DATE NOT NULL`, `status VARCHAR(10) NOT NULL DEFAULT 'OPEN' CHECK (status IN ('OPEN','CLOSED'))` | Index on `user_id`; `current_progress_amount` (§2.2.6) computed, not stored (BR-10) |
| `investment_portfolios` | `InvestmentPortfolio` | `id UUID PK`, `user_id UUID FK → users.id NOT NULL UNIQUE`, `name VARCHAR(100) NOT NULL` | `UNIQUE` on `user_id` enforces the 1:1 with `users` (§2.3.2); `total_current_value` (§2.2.7) computed, not stored |
| `holdings` | `Holding` | `id UUID PK`, `investment_portfolio_id UUID FK → investment_portfolios.id NOT NULL`, `asset_id UUID FK → assets.id NOT NULL`, `quantity DECIMAL(18,6) NOT NULL CHECK (quantity > 0)`, `purchase_price DECIMAL(14,2) NOT NULL` | Index on `investment_portfolio_id`, `asset_id`; `current_value` (§2.2.9) computed, not stored |
| `assets` | `Asset` | `id UUID PK`, `name VARCHAR(150) NOT NULL`, `ticker_symbol VARCHAR(20) NOT NULL UNIQUE`, `asset_type VARCHAR(10) NOT NULL CHECK (asset_type IN ('STOCK','FUND','CRYPTO'))`, `current_market_price DECIMAL(14,4) NOT NULL` | Shared reference table — no `user_id` (§2.1) |
| `notifications` | `Notification` | `id UUID PK`, `user_id UUID FK → users.id NOT NULL`, `message_content VARCHAR(500) NOT NULL`, `notification_type VARCHAR(20) NOT NULL`, `is_read BOOLEAN NOT NULL DEFAULT false`, `triggered_at TIMESTAMP NOT NULL DEFAULT now()` | Composite index on `(user_id, is_read)` for unread-count queries (NH-US-01) |

##### Migration Strategy

- **MVP:** Alembic migrations, autogenerated and then reviewed and completed by hand (RLS policies, data steps) before merge; PostgreSQL in every environment (§4.3.2).
- **Seed migration:** inserts the two fixed `roles` rows (`ADMIN`, `USER`) only — it holds no credentials. The first ADMIN is created with `python manage.py createsuperuser` (RUNBOOK §9), which also grants the `ADMIN` role, so there is at least one account able to run UM-US-01 on a fresh deployment.
- **Change policy:** prefer additive, backward-compatible migrations (new nullable columns/tables) over destructive ones (column drops/renames) once data exists; a rename is modeled as add-column → backfill → drop-old-column across separate migrations.
- **Every environment** runs the same migration history; no hand-written SQL divergence between environments.

### 4.4 Process View

*("4+1 Views" Model – Process View)*

Typical runtime behavior:
1. Controller receives request
2. Service applies business rules
3. Repository accesses data
4. Response is returned to the UI

Concurrency and performance optimizations may be introduced in later releases.

#### 4.4.1 Sequence Diagrams
> Showing how the Service Layer coordinates Domain Object.

```text
{Actor} -> {Service}: {method_call}
{Service} -> {Repository}: find(id)
{Repository} --> {Service}: {DomainObject}
{Service} -> {Service}: execute_business_logic({DomainObject})
{Service} -> {Repository}: save({DomainObject})
```

### 4.5 Physical View

*("4+1 Views" Model – Physical View)*

Initial deployment:
- Single application instance
- Single database
- Separate development and production environments

This view may evolve as scalability requirements grow.

### 4.6 Key Scenarios

Key scenarios are used to validate that the system architecture can support real business needs.
Each scenario corresponds to a User Story defined in Chapter 5.
These scenarios represent the Scenarios (+1 View) of the "4+1 Views" Model.

**Scenario Index**

| Scenario ID | Feature | User Story | MVP | Notes |
|-------------|---------|------------|-----|-------|
| S-SEC-01 | System Security (SS) | SS-US-01 Login | ✔ | Required before protected actions |
| S-URM-01 | User Management (UM) | UM-US-01 Register an FFM Account (Visitor) | ✔ | Entry point: creates the Family (Tenant) and its first PARENT |
| S-WAL-01 | Wallet Management (WM) | WM-US-01 Create a Wallet | ✔ | Core financial container |
| S-CAT-01 | Category Management (CM) | CM-US-01 Create a Category | ✔ | Used by transactions |
| S-BUD-01 | Budget Management (BM) | BM-US-01 Create a Budget | ✔ | Spending control |
| S-TRX-01 | Transaction Management (TM) | TM-US-01 Create a Transaction for a Wallet | ✔ | Primary core scenario |
| S-RPT-01 | Financial Reporting (RPT) | RPT-US-01 View the Summary Report | ✔ | Insight & feedback loop |
| S-NOT-01 | Notification Handling (NH) | NH-US-01 View the list of Notifications | ✔ | User awareness |

### 4.7 Architecture Principles

- Keep domain pure
- Secure by default
- API-first
- Data consistency first
- Fail-safe
- Idempotency for finance ops
- Observability ready
- Logs are first-class signals

---

## 5. Product Features and User Story Specification

This chapter provides build-ready design details per Feature and User Story, aligned with the SRS.

> **Last synced with SRS §7:** 08-Dec-2026. Story headings below mirror SRS §7 1:1. §2, §4, and §6 of this SDS still describe the PFM-era design and are pending the FFM redesign.

### 5.1 System Security (SS)

#### 5.1.1 SS-US-01: Login (ADMIN, PARENT, CHILD) [MVP]

*(Details to be defined)*

#### 5.1.2 SS-US-02: Logout (ADMIN, PARENT, CHILD) [MVP]

*(Details to be defined)*

#### 5.1.3 SS-US-03: Recover Account Access (ADMIN, PARENT, CHILD)

*(Details to be defined)*

### 5.2 User Management (UM)

#### 5.2.1 UM-US-01: Register an FFM Account (Visitor) [MVP]

*(Details to be defined)*

#### 5.2.2 UM-US-02: List Users (ADMIN)

*(Details to be defined)*

#### 5.2.3 UM-US-03: Search Users (ADMIN)

*(Details to be defined)*

#### 5.2.4 UM-US-04: View My Profile (ADMIN, PARENT, CHILD)

*(Details to be defined)*

#### 5.2.5 UM-US-05: Update My Profile (ADMIN, PARENT, CHILD)

*(Details to be defined)*

#### 5.2.6 UM-US-06: Verify My Email Address (Visitor) [MVP]

*(Details to be defined)*

#### 5.2.7 UM-US-07: Change My Password (ADMIN, PARENT, CHILD)

*(Details to be defined)*

### 5.3 Family Management (FM)

> The ADMIN stories (FM-US-01, FM-US-02, FM-US-04, FM-US-06, FM-US-08, FM-US-09) act on a Family's operational information only — never on its financial data (SRS BR-24).

#### 5.3.1 FM-US-01: List Families (ADMIN)

*(Details to be defined)*

#### 5.3.2 FM-US-02: Search Families (ADMIN)

*(Details to be defined)*

#### 5.3.3 FM-US-03: View My Family (PARENT, CHILD)

*(Details to be defined)*

#### 5.3.4 FM-US-04: View a Family (ADMIN)

*(Details to be defined)*

#### 5.3.5 FM-US-05: Update the Family Settings (PARENT)

*(Details to be defined)*

#### 5.3.6 FM-US-06: Close a Family (ADMIN)

**Goal:** Allow an ADMIN to permanently delete a customer Family that is already suspended (BR-17); cascades to everything the Family composes (Members, Users, Invitations, Wallets with Transactions/RecurringTransactions, Categories, Budgets, Assets, Liabilities, InvestmentPortfolios with Investments, FinancialGoals, FinancialPlans, DataImports, Notifications) in one transaction (AR-05).

**Error Responses**
- `403` (caller lacks ADMIN role)
- `404` Family not found
- `409` — Family is still active (must be suspended first, BR-17)

*(Remaining details to be defined)*

#### 5.3.7 FM-US-07: Maintain Exchange Rates (PARENT)

*(Details to be defined)*

#### 5.3.8 FM-US-08: Suspend a Family (ADMIN)

**Goal:** Allow an ADMIN to set a customer Family's operational status to suspended so none of its Users can authenticate, without touching any of its data (BR-16).

**APIs Involved:**
- Endpoint: `POST /families/{id}/suspend/` (state-transition action endpoint per API-05)

**Error Responses**
- `403` (caller lacks ADMIN role)
- `404` Family not found (the Platform Family is never addressable here, BR-32)

*(Remaining details to be defined)*

#### 5.3.9 FM-US-09: Reactivate a Family (ADMIN)

*(Details to be defined)*

### 5.4 Member Management (MM)

#### 5.4.1 MM-US-01: Invite a Member (PARENT) [MVP]

*(Details to be defined)*

#### 5.4.2 MM-US-02: List Members and Pending Invitations (PARENT) [MVP]

*(Details to be defined)*

#### 5.4.3 MM-US-03: Search Members (PARENT)

*(Details to be defined)*

#### 5.4.4 MM-US-04: View a Member (PARENT)

*(Details to be defined)*

#### 5.4.5 MM-US-05: Change a Member's Role (PARENT)

*(Details to be defined)*

#### 5.4.6 MM-US-06: Remove a Member (PARENT)

*(Details to be defined)*

#### 5.4.7 MM-US-07: Cancel a Pending Invitation (PARENT)

*(Details to be defined)*

#### 5.4.8 MM-US-08: Accept an Invitation (Visitor) [MVP]

*(Details to be defined)*

#### 5.4.9 MM-US-09: Add a Managed Member for a Young Child (PARENT) [MVP]

*(Details to be defined)*

#### 5.4.10 MM-US-10: Invite a Managed Member to Sign In (PARENT)

*(Details to be defined)*

### 5.5 Wallet Management (WM)

#### 5.5.1 WM-US-01: Create a Wallet (PARENT, CHILD) [MVP]

*(Details to be defined)*

#### 5.5.2 WM-US-02: List Wallets (PARENT, CHILD) [MVP]

*(Details to be defined)*

#### 5.5.3 WM-US-03: Search Wallets (PARENT, CHILD)

*(Details to be defined)*

#### 5.5.4 WM-US-04: View a Wallet (PARENT, CHILD) [MVP]

*(Details to be defined)*

#### 5.5.5 WM-US-05: Update a Wallet (PARENT, CHILD)

*(Details to be defined)*

#### 5.5.6 WM-US-06: Delete a Wallet (PARENT, CHILD)

**Goal:** Allow a User to delete a Wallet they manage (BR-25), cascading to its Transactions and RecurringTransactions (SRS §2.3 Composition).

**Error Responses**
- `403 WALLET_ACCESS_DENIED`
- `404 WALLET_NOT_FOUND`

*(Remaining details to be defined)*

#### 5.5.7 WM-US-07: Set a Wallet as default (PARENT, CHILD)

*(Details to be defined)*

### 5.6 Category Management (CM)

#### 5.6.1 CM-US-01: Create a Category (PARENT)

*(Details to be defined)*

#### 5.6.2 CM-US-02: List Categories (PARENT, CHILD) [MVP]

*(Details to be defined)*

#### 5.6.3 CM-US-03: Search Categories (PARENT, CHILD)

*(Details to be defined)*

#### 5.6.4 CM-US-04: View a Category (PARENT, CHILD)

*(Details to be defined)*

#### 5.6.5 CM-US-05: Update a Category (PARENT)

*(Details to be defined)*

#### 5.6.6 CM-US-06: Delete a Category (PARENT)

*(Details to be defined)*

### 5.7 Transaction Management (TM)

#### 5.7.1 TM-US-01: Create a Transaction for a Wallet (PARENT, CHILD) [MVP]

**Goal:** Allow an authenticated User to create an income or expense Transaction for a Wallet of their Family they may record Transactions in (BR-25).

**Preconditions:**
- User is authenticated.
- Wallet exists, belongs to the User's Family, and the User may record Transactions in it (BR-04, BR-25).

**Layers Involved:**
- TransactionController
- TransactionService
- TransactionRepository
- WalletRepository
- CategoryRepository (optional)
- Budget / Notification logic (optional)

**APIs Involved:**
- Endpoint: `POST /transactions`

**Success Response**
- `transaction_id`
- `status`
- `message`

**Error Responses**
- `400 INVALID_INPUT`
- `403 WALLET_ACCESS_DENIED`
- `404 WALLET_NOT_FOUND`

**Main Flow**
1. Controller receives request and validates input.
2. Service validates wallet ownership.
3. Service creates a Transaction.
4. Repository persists data transactionally.
5. Optional: budget update and notification trigger.
6. Controller returns a response.

#### 5.7.2 TM-US-02: List Transactions (PARENT, CHILD) [MVP]

*(Details to be defined)*

#### 5.7.3 TM-US-03: Search Transactions by Wallet, Category, Type, or Date Range (PARENT, CHILD)

**Goal:** Allow a User to narrow the Transaction list (GET /transactions) via query parameters, scoped to the Wallets/Categories of their Family they are permitted to see (BR-25).

**APIs Involved:**
- Endpoint: `GET /transactions?wallet_id=&category_id=&type=&date_from=&date_to=`

*(Remaining details to be defined)*

#### 5.7.4 TM-US-04: View a Transaction (PARENT, CHILD) [MVP]

*(Details to be defined)*

#### 5.7.5 TM-US-05: Update a Transaction (PARENT, CHILD) [MVP]

*(Details to be defined)*

#### 5.7.6 TM-US-06: Delete a Transaction (PARENT, CHILD) [MVP]

*(Details to be defined)*

#### 5.7.7 TM-US-07: Create a RecurringTransaction (PARENT, CHILD)

*(Details to be defined)*

#### 5.7.8 TM-US-08: List RecurringTransactions (PARENT, CHILD)

*(Details to be defined)*

#### 5.7.9 TM-US-09: Update a RecurringTransaction (PARENT, CHILD)

*(Details to be defined)*

#### 5.7.10 TM-US-10: Delete a RecurringTransaction (PARENT, CHILD)

*(Details to be defined)*

#### 5.7.11 TM-US-11: Transfer Money Between Wallets (PARENT, CHILD) [MVP]

*(Details to be defined)*

#### 5.7.12 TM-US-12: View a Transaction's Change History (PARENT, CHILD)

*(Details to be defined)*

#### 5.7.13 TM-US-13: Give Pocket Money to a CHILD (PARENT) [MVP]

*(Details to be defined)*

#### 5.7.14 TM-US-14: Split a Shared Expense (PARENT, CHILD) [MVP]

*(Details to be defined)*

#### 5.7.15 TM-US-15: View Balances Between Members (PARENT, CHILD) [MVP]

*(Details to be defined)*

#### 5.7.16 TM-US-16: Settle Up with a Member (PARENT, CHILD) [MVP]

*(Details to be defined)*

### 5.8 Budget Management (BM)

#### 5.8.1 BM-US-01: Create a Budget (PARENT, CHILD) [MVP]

*(Details to be defined)*

#### 5.8.2 BM-US-02: List Budgets (PARENT, CHILD) [MVP]

*(Details to be defined)*

#### 5.8.3 BM-US-03: Search Budgets (PARENT, CHILD)

*(Details to be defined)*

#### 5.8.4 BM-US-04: View a Budget (PARENT, CHILD) [MVP]

*(Details to be defined)*

#### 5.8.5 BM-US-05: Update a Budget (PARENT, CHILD)

*(Details to be defined)*

#### 5.8.6 BM-US-06: Delete a Budget (PARENT, CHILD)

*(Details to be defined)*

#### 5.8.7 BM-US-07: View Family Budget Performance (PARENT)

*(Details to be defined)*

### 5.9 Asset Management (AM)

#### 5.9.1 AM-US-01: Create an Asset (PARENT, CHILD)

*(Details to be defined)*

#### 5.9.2 AM-US-02: List Assets (PARENT, CHILD)

*(Details to be defined)*

#### 5.9.3 AM-US-03: Search Assets (PARENT, CHILD)

*(Details to be defined)*

#### 5.9.4 AM-US-04: View an Asset (PARENT, CHILD)

*(Details to be defined)*

#### 5.9.5 AM-US-05: Update an Asset (PARENT, CHILD)

*(Details to be defined)*

#### 5.9.6 AM-US-06: Delete an Asset (PARENT, CHILD)

*(Details to be defined)*

#### 5.9.7 AM-US-07: Update an Asset's Valuation (PARENT, CHILD)

*(Details to be defined)*

#### 5.9.8 AM-US-08: Record an Asset Acquisition or Disposal (PARENT, CHILD)

*(Details to be defined)*

### 5.10 Liability Management (LM)

#### 5.10.1 LM-US-01: Create a Liability (PARENT, CHILD)

*(Details to be defined)*

#### 5.10.2 LM-US-02: List Liabilities (PARENT, CHILD)

*(Details to be defined)*

#### 5.10.3 LM-US-03: Search Liabilities (PARENT, CHILD)

*(Details to be defined)*

#### 5.10.4 LM-US-04: View a Liability (PARENT, CHILD)

*(Details to be defined)*

#### 5.10.5 LM-US-05: Update a Liability (PARENT, CHILD)

*(Details to be defined)*

#### 5.10.6 LM-US-06: Delete a Liability (PARENT, CHILD)

*(Details to be defined)*

#### 5.10.7 LM-US-07: Record a Liability Activity (PARENT, CHILD)

*(Details to be defined)*

### 5.11 Investment Management (IM)

#### 5.11.1 IM-US-01: Create an InvestmentPortfolio (PARENT, CHILD)

*(Details to be defined)*

#### 5.11.2 IM-US-02: List InvestmentPortfolios (PARENT, CHILD)

*(Details to be defined)*

#### 5.11.3 IM-US-03: View an InvestmentPortfolio (PARENT, CHILD)

*(Details to be defined)*

#### 5.11.4 IM-US-04: Update the InvestmentPortfolio Settings (PARENT, CHILD)

*(Details to be defined)*

#### 5.11.5 IM-US-05: Delete an InvestmentPortfolio (PARENT, CHILD)

*(Details to be defined)*

#### 5.11.6 IM-US-06: Add an Investment (PARENT, CHILD)

*(Details to be defined)*

#### 5.11.7 IM-US-07: Search Investments (PARENT, CHILD)

*(Details to be defined)*

#### 5.11.8 IM-US-08: View an Investment (PARENT, CHILD)

*(Details to be defined)*

#### 5.11.9 IM-US-09: Update an Investment (PARENT, CHILD)

*(Details to be defined)*

#### 5.11.10 IM-US-10: Delete an Investment (PARENT, CHILD)

*(Details to be defined)*

#### 5.11.11 IM-US-11: Record an Investment Activity (PARENT, CHILD)

*(Details to be defined)*

#### 5.11.12 IM-US-12: View InvestmentPortfolio Performance (PARENT, CHILD)

*(Details to be defined)*

#### 5.11.13 IM-US-13: View Rebalancing Adjustments (PARENT, CHILD)

*(Details to be defined)*

### 5.12 Goal Management (GM)

#### 5.12.1 GM-US-01: Create a FinancialGoal (PARENT, CHILD) [MVP]

*(Details to be defined)*

#### 5.12.2 GM-US-02: List FinancialGoals (PARENT, CHILD) [MVP]

*(Details to be defined)*

#### 5.12.3 GM-US-03: Search FinancialGoals (PARENT, CHILD)

*(Details to be defined)*

#### 5.12.4 GM-US-04: View a FinancialGoal (PARENT, CHILD) [MVP]

*(Details to be defined)*

#### 5.12.5 GM-US-05: Update a FinancialGoal (PARENT, CHILD)

*(Details to be defined)*

#### 5.12.6 GM-US-06: Delete a FinancialGoal (PARENT, CHILD)

**Goal:** Allow a User to delete a FinancialGoal they manage; linked Transactions are unlinked, not deleted (`transactions.financial_goal_id` ON DELETE SET NULL), and its earmarked allocations are released (BR-14).

*(Remaining details to be defined)*

#### 5.12.7 GM-US-07: Close a FinancialGoal (PARENT, CHILD)

*(Details to be defined)*

#### 5.12.8 GM-US-08: Earmark a Resource for a FinancialGoal (PARENT, CHILD)

*(Details to be defined)*

#### 5.12.9 GM-US-09: Record a FinancialGoal Contribution or Withdrawal (PARENT, CHILD) [MVP]

*(Details to be defined)*

### 5.13 Financial Planning (FP)

#### 5.13.1 FP-US-01: Create a FinancialPlan (PARENT, CHILD)

*(Details to be defined)*

#### 5.13.2 FP-US-02: List FinancialPlans (PARENT, CHILD)

*(Details to be defined)*

#### 5.13.3 FP-US-03: Search FinancialPlans (PARENT, CHILD)

*(Details to be defined)*

#### 5.13.4 FP-US-04: View a FinancialPlan (PARENT, CHILD)

*(Details to be defined)*

#### 5.13.5 FP-US-05: Update a FinancialPlan (PARENT, CHILD)

*(Details to be defined)*

#### 5.13.6 FP-US-06: Delete a FinancialPlan (PARENT, CHILD)

*(Details to be defined)*

#### 5.13.7 FP-US-07: Compare a FinancialPlan against Actual Results (PARENT, CHILD)

*(Details to be defined)*

#### 5.13.8 FP-US-08: Project the Future Financial Position (PARENT, CHILD)

*(Details to be defined)*

#### 5.13.9 FP-US-09: Compare Financial Scenarios (PARENT, CHILD)

*(Details to be defined)*

### 5.14 Notification Handling (NH)

#### 5.14.1 NH-US-01: View the list of Notifications (PARENT, CHILD)

*(Details to be defined)*

#### 5.14.2 NH-US-02: Search Notifications (PARENT, CHILD)

*(Details to be defined)*

#### 5.14.3 NH-US-03: View a Notification (PARENT, CHILD)

*(Details to be defined)*

#### 5.14.4 NH-US-04: Dismiss a Notification (PARENT, CHILD)

**Goal:** Allow a User to permanently delete a Notification row they no longer want to see. Not a state transition — see §2.4 note under the Notification STD.

*(Remaining details to be defined)*

#### 5.14.5 NH-US-05: Mark a Notification as Read (PARENT, CHILD)

*(Details to be defined)*

#### 5.14.6 NH-US-06: Mark a Notification as Unread (PARENT, CHILD)

**Goal:** Allow a User to set `notifications.is_read = false` on a previously-read Notification (reverse of NH-US-05); see the now-bidirectional Notification STD (§2.4).

*(Remaining details to be defined)*

#### 5.14.7 NH-US-07: Manage Notification Preferences (PARENT, CHILD)

*(Details to be defined)*

### 5.15 Import and Export (IE)

#### 5.15.1 IE-US-01: Import Financial Data from a File (PARENT, CHILD)

*(Details to be defined)*

#### 5.15.2 IE-US-02: Review and Confirm an Import (PARENT, CHILD)

*(Details to be defined)*

#### 5.15.3 IE-US-03: Export Financial Data (PARENT, CHILD)

*(Details to be defined)*

#### 5.15.4 IE-US-04: Export a Financial Report (PARENT, CHILD)

*(Details to be defined)*

#### 5.15.5 IE-US-05: Import from Another Finance Application or a Spreadsheet Template (PARENT, CHILD)

*(Details to be defined)*

### 5.16 AI Data Capture (ADC)

#### 5.16.1 ADC-US-01: Capture a Transaction from a Natural-Language Description (PARENT, CHILD) [MVP]

*(Details to be defined)*

#### 5.16.2 ADC-US-02: Capture a Transaction from Voice Input (PARENT, CHILD)

*(Details to be defined)*

#### 5.16.3 ADC-US-03: Capture a Transaction from a Receipt Image (PARENT, CHILD) [MVP]

*(Details to be defined)*

#### 5.16.4 ADC-US-04: Capture Transactions from a Financial Document (PARENT, CHILD)

*(Details to be defined)*

#### 5.16.5 ADC-US-05: List Pending TransactionDrafts (PARENT, CHILD)

*(Details to be defined)*

#### 5.16.6 ADC-US-06: Review and Confirm a TransactionDraft (PARENT, CHILD) [MVP]

*(Details to be defined)*

#### 5.16.7 ADC-US-07: Give Feedback on a Suggestion (PARENT, CHILD)

*(Details to be defined)*

#### 5.16.8 ADC-US-08: Capture a Transaction from a Bank Notification (PARENT, CHILD) [MVP]

*(Details to be defined)*

### 5.17 Financial Insights (FI)

#### 5.17.1 FI-US-01: List My FinancialInsights (PARENT, CHILD)

*(Details to be defined)*

#### 5.17.2 FI-US-02: Search FinancialInsights (PARENT, CHILD)

*(Details to be defined)*

#### 5.17.3 FI-US-03: View a FinancialInsight's Explanation (PARENT, CHILD)

*(Details to be defined)*

#### 5.17.4 FI-US-04: Dismiss a FinancialInsight (PARENT, CHILD)

*(Details to be defined)*

#### 5.17.5 FI-US-05: Get Notified of a Proactive FinancialInsight (PARENT, CHILD)

*(Details to be defined)*

#### 5.17.6 FI-US-06: Rate a FinancialInsight (PARENT, CHILD)

*(Details to be defined)*

#### 5.17.7 FI-US-07: View Family-wide FinancialInsights (PARENT)

*(Details to be defined)*

### 5.18 AI Financial Assistant (AFA)

#### 5.18.1 AFA-US-01: Ask the AI Financial Assistant about My Finances (PARENT, CHILD)

*(Details to be defined)*

#### 5.18.2 AFA-US-02: List My AssistantConversations (PARENT, CHILD)

*(Details to be defined)*

#### 5.18.3 AFA-US-03: Search AssistantConversations (PARENT, CHILD)

*(Details to be defined)*

#### 5.18.4 AFA-US-04: View an AssistantConversation (PARENT, CHILD)

*(Details to be defined)*

#### 5.18.5 AFA-US-05: Delete an AssistantConversation (PARENT, CHILD)

*(Details to be defined)*

#### 5.18.6 AFA-US-06: Evaluate a Scenario with the AI Financial Assistant (PARENT, CHILD)

*(Details to be defined)*

#### 5.18.7 AFA-US-07: Prepare a Financial Activity with the AI Financial Assistant (PARENT, CHILD)

*(Details to be defined)*

### 5.19 Financial Reporting (RPT)

#### 5.19.1 RPT-US-01: View the Summary Report (PARENT, CHILD)

*(Details to be defined)*

#### 5.19.2 RPT-US-02: View Income Report (PARENT, CHILD)

*(Details to be defined)*

#### 5.19.3 RPT-US-03: View Expense Report (PARENT, CHILD)

*(Details to be defined)*

#### 5.19.4 RPT-US-04: Filter Reports by Date (PARENT, CHILD)

*(Details to be defined)*

#### 5.19.5 RPT-US-05: Filter Reports by Member, Wallet, or Category (PARENT, CHILD)

*(Details to be defined)*

#### 5.19.6 RPT-US-06: View the Net Worth Report (PARENT, CHILD)

*(Details to be defined)*

#### 5.19.7 RPT-US-07: View the Cash Flow Report (PARENT, CHILD)

*(Details to be defined)*

#### 5.19.8 RPT-US-08: View Consolidated Family Reports (PARENT)

*(Details to be defined)*

### 5.20 Dashboard (DB)

#### 5.20.1 DB-US-01: View the Dashboard (PARENT, CHILD) [MVP]

**Goal:** Aggregate the Wallet balances, recent Transactions, income/expense totals, Budget status, Net Worth, and FinancialGoal progress the authenticated User is permitted to see into a single read (BR-13, BR-25, BR-27).

**Layers Involved:**
- DashboardController
- DashboardService (composes WalletRepository, TransactionRepository, BudgetRepository, FinancialGoalRepository, AssetRepository, LiabilityRepository, InvestmentPortfolioRepository — read-only, no new persisted model)

*(Remaining details to be defined)*

#### 5.20.2 DB-US-02: Filter the Dashboard by Date Range (PARENT, CHILD)

**Goal:** Allow a User to scope the Dashboard's balances/recent-Transactions/Budget-status/Goal-progress read (DB-US-01) to a specific date range, mirroring RPT-US-04's filter pattern.

**APIs Involved:**
- Endpoint: `GET /dashboard?date_from=&date_to=`

*(Remaining details to be defined)*

#### 5.20.3 DB-US-03: Navigate from a Dashboard Summary to its Detail Screen (PARENT, CHILD)

**Goal:** Pure client-side navigation from a Dashboard summary card to the corresponding Wallet (WM-US-04) or Budget (BM-US-04) detail screen — no new API, reuses existing detail endpoints.

*(Remaining details to be defined)*

#### 5.20.4 DB-US-04: View the Consolidated Family Dashboard (PARENT)

*(Details to be defined)*

---

## 6. API Design

### 6.1 API Design Standards

- **Protocol:** REST-style APIs
- **Naming convention:** plural lowercase resource nouns, kebab-case for multi-word resources (e.g. `/wallets`, `/financial-goals`)
- **Authentication style:** JWT Bearer (`djangorestframework-simplejwt`) — obtain via `POST /auth/login/`, refresh via `POST /auth/refresh/`, send `Authorization: Bearer <access_token>`
- **Versioning:** URL-based (`/api/v1`)
- **Pagination:** DRF `PageNumberPagination`, default page size 20, on all list endpoints
- **Payload Format:** JSON request/response

**Standard error structure:**
- `error_code`
- `message`
- `details` (optional)

### 6.2 Data Transfer Objects (DTOs) & Domain Mapping

> This section is the **Anti-Corruption Layer contract** between the external API surface and the
> internal Technical Domain Model (§2.1). Its purpose: internal model changes (renames, refactors,
> DB normalisations) must never silently break the API contract.
>
> Every DTO MUST have a 1:1 corresponding Pydantic model in code (Request/Response class).
> A PR that renames a Domain Object attribute MUST update both this table and the Pydantic model.

#### 6.2.1 DTO Registry

| DTO Name | Direction | Source Domain Object(s) | Structural Pattern | Breaking Change Risk |
|----------|-----------|-------------------------|--------------------|----------------------|
| `UserSerializer` (request) | In (Client → API) | `User` | Subset — `full_name`, `email`, `password` | Medium |
| `UserSerializer` (response) | Out (API → Client) | `User` | Projected Subset — `id`, `full_name`, `email`, `is_active`, `created_at`; never `password` | Medium |
| `{Resource}Response` | Out (API → Client) | `{DomainObject}` | Direct Map \| Projected Subset \| Flattened Join \| Composed | Low \| Medium \| High |
| `{Resource}Request` | In (Client → API) | `{DomainObject}` | Direct Map \| Subset | Low \| Medium \| High |

#### 6.2.2 Field-Level Mapping

*(To be defined)*

### 6.3 API Index

> **Idempotency:** Endpoints marked `✓` produce the same result if retried.

| API ID | Method | Path | Feature | Idempotency |
|--------|--------|------|---------|-------------|
| API-SS-01 | `POST` | `/auth/login/` | System Security | ✗ |
| API-SS-02 | `POST` | `/auth/refresh/` | System Security | ✗ |
| API-UM-01 | `POST` | `/users/` | User Management | ✗ |
| API-WAL-01 | `POST` | `/wallets` | Wallet Management | ✗ |
| API-WAL-02 | `GET` | `/wallets` | Wallet Management | ✓ |
| API-WAL-03 | `GET` | `/wallets/{id}` | Wallet Management | ✓ |
| API-TRX-01 | `POST` | `/transactions` | Transaction Management | ✗ |
| API-TRX-02 | `GET` | `/transactions` | Transaction Management | ✓ |
| API-TRX-03 | `GET` | `/transactions/{id}` | Transaction Management | ✓ |

### 6.4 API Specification

> **OpenAPI / Swagger:** {Link to Swagger UI / Redoc}

#### 6.4.1 POST /wallets

*(To be defined)*

#### 6.4.2 GET /wallets

*(To be defined)*

#### 6.4.3 GET `/wallets/{id}`

*(To be defined)*

#### 6.4.4 POST /categories

*(To be defined)*

#### 6.4.5 POST /budgets

*(To be defined)*

#### 6.4.6 POST /transactions

**Main Flow**
1. Controller receives request and validates input.
2. Service validates wallet ownership.
3. Service creates a Transaction.
4. Repository persists data transactionally.
5. Optional: budget update and notification trigger.
6. Controller returns a response.

**Success Response**
- `transaction_id`
- `status`
- `message`

**Error Responses**
- `400 INVALID_INPUT`
- `403 WALLET_ACCESS_DENIED`
- `404 WALLET_NOT_FOUND`

### 6.5 API → User Story Traceability

> Ensures every endpoint exists to fulfill a specific requirement from the SRS.

| API | Endpoint | Feature | User Story |
|-----|----------|---------|------------|
| API-WAL-01 | `POST /wallets` | Wallet Management | WM-US-01 |
| API-TRX-01 | `POST /transactions` | Transaction Management | TM-US-01 |

### 6.6 Error Response Catalog

> Global error codes shared across all endpoints.

| HTTP | Error Code | Domain/Business Reason | Resolution |
|------|------------|-------------------------|------------|
| 400 | `INVALID_INPUT` | Request payload fails validation | Check required fields and formats. |
| 403 | `WALLET_ACCESS_DENIED` | User does not own the referenced Wallet | Verify wallet ownership. |
| 404 | `WALLET_NOT_FOUND` | Provided wallet ID does not exist | Verify ID and retry. |

---

## 7. Security Design

### 7.1 User Authentication

All protected APIs require authenticated user context.

### 7.2 User Authorization

Users can only access data they own (e.g., Wallet, Transaction, Category).

### 7.3 Threat Modeling

*(To be defined)*

### 7.4 Data Protection

*(To be defined)*

### 7.5 Secret Management

*(To be defined)*

---

## 8. Non-Functional Requirements (NFR)

> Architectural fulfillment of SRS Section 4.

| No. | NFR | Design Approach |
|-----|-----|-----------------|
| 1 | Performance | Indexed queries |
| 2 | Availability | Single-instance initially |
| 3 | Scalability | Clean layering |
| 4 | Security | Auth + ownership checks |
| 5 | Privacy | User data isolation |
| 6 | Reliability | Transactional writes |

---

## 9. Design Decisions and Tradeoffs (DDT)

This section records **cross-cutting** decisions only ([constitution.md § Cross-Document Consistency](.specify/memory/constitution.md#cross-document-consistency)). A decision belongs here when it does at least one of the following:
1. affects more than one Feature;
2. sets a pattern that other stories are expected to reuse;
3. chooses a technology, library, external service, or integration;
4. accepts a deviation from the constitution.

Every other decision is recorded in the `plan.md` of the story that needs it (Decisions & Rationale, or its optional Design Decisions block).

Decisions are grouped into **Architecture Decisions** (choices that shape the whole system), **Backend Decisions**, and **Frontend Decisions**. Each entry has a Status and follows the layout Question → Options (pros and cons) → Decision → Rationale → Mitigation; Options and Mitigation may be left out only when there was no real alternative.

When an entry turns out to concern only one story or one Feature, it moves to that `plan.md`, and its number stays here as a one-line stub — `#### 9.x.y [Title] — (moved to [specs/[feature]/plan.md](specs/[feature]/plan.md#[anchor]))` — so references keep working; numbers are never reused.

### 9.1 Architecture Decisions

#### 9.1.1 Technology Stack

**Status:** Accepted (2026-12-11) — reflected in [constitution.md § Technology Stack](.specify/memory/constitution.md#technology-stack). It replaces the Django + Next.js + SQLite scaffold inherited from PFM (constitution § Transition from the PFM Scaffold).

**Question:** Which backend, frontend, and database technologies should FFM be built on?

The requirements that drive the choice:
- **Mobile-first capture:** everyday Transactions are recorded on a phone in seconds — a short description, a receipt photo, or a shared bank notification (SRS §3.16, §5.2).
- **AI throughout:** structured extraction, insights, and an Assistant that calls tools and streams answers (SRS §3.16–§3.18), under the guardrails BR-34..37.
- **Strict Tenant isolation** between Families (BR-24) and exact money arithmetic across currencies (BR-29).
- **Vietnamese and English** from the first screen (SRS §5.4), and possible **hosting in Vietnam** (SRS §4.5, data residency).
- **Builders:** one developer with AI coding agents builds the MVP; course students build their own MVPs with the same stack and SDLC, so it must be mainstream, well documented, and strongly typed.

**Options — Backend**

| Option | Pros | Cons |
|--------|------|------|
| **A. Python · FastAPI · Pydantic · SQLAlchemy 2 (async)** | Async-first: streams Assistant answers and runs parallel AI calls without extra machinery. Pydantic models define the API contract, the OpenAPI document, **and** the AI tool and structured-output schemas — one schema system for API and AI. Python is the language of the AI and data ecosystem (forecasting, XIRR, anomaly detection later). Small, explicit, easy for AI agents and students to read | Authentication, migrations (Alembic), and admin are assembled rather than built in; more conventions to set up front (this constitution's AR rules) |
| B. Python · Django · DRF | Most built in: ORM, migrations, auth, admin | Synchronous by default — streaming and parallel AI calls need ASGI care; DRF serializers and AI schemas are two separate schema systems; the existing scaffold carries PFM-era models that would be rewritten anyway |
| C. TypeScript · Next.js full stack (server actions, Drizzle/Prisma) | One language and one deployment; shared types end to end | Money needs a decimal library everywhere; no Python for later analytics and ML; business logic in server actions makes the layering rules easy to blur |
| D. Backend-as-a-Service (Supabase, Firebase) | Fastest start; auth and row-level security built in | Vendor lock-in; no hosting in Vietnam for the data-residency case; business rules split between the database and clients; less to learn about software engineering |

**Options — Frontend**

| Option | Pros | Cons |
|--------|------|------|
| **A. React · TypeScript · Vite SPA, installable as a PWA** | One codebase for phone and desktop, installable from the browser, no app-store release; Android share target for bank notifications; simple static build behind the same origin as the API; huge ecosystem | iOS PWAs cannot be share targets and have limited background features (see §9.1.6) |
| B. Next.js | Server rendering and routing built in | Its server features add a second server beside the API without benefit for a signed-in app; no SEO need |
| C. Native app (React Native / Expo or Flutter) | Best phone experience and OS integration | App-store releases and a second codebase for the web; slower for a solo MVP — kept as a later option (§9.1.6) |

**Options — Database**

| Option | Pros | Cons |
|--------|------|------|
| **A. PostgreSQL from day one** | Row-Level Security as a second isolation layer (§9.1.3); exact `NUMERIC`; real concurrency; the same engine in every environment | Needs Docker on developer machines |
| B. SQLite for the MVP, PostgreSQL later | Zero setup | No Row-Level Security, one writer at a time, and a migration to plan — the riskiest part (isolation) would be built twice |

**Decision:**

| Layer | Choice |
|-------|--------|
| Backend | Python 3.12 · FastAPI · Pydantic v2 · SQLAlchemy 2 (async, `asyncpg`) · Alembic · `uv` |
| Database | PostgreSQL 16 with Row-Level Security |
| Frontend | React 19 · TypeScript 5 (strict) · Vite · TanStack Query · React Router · Tailwind CSS v4 · PWA |
| AI | One external provider behind an adapter (§9.1.5) |
| Runtime | Docker Compose (§9.1.7) |

**Rationale:**
- FFM is AI-heavy, and FastAPI + Pydantic gives one schema system for the API and the AI: the `TransactionDraft` an LLM extracts from "phở 50k" is the same Pydantic model the confirm endpoint accepts, which keeps the BR-34 confirmation path simple.
- Async request handling suits streaming Assistant answers and calling the AI service without blocking other Families' requests.
- PostgreSQL from day one lets Tenant isolation be enforced by the database as well as by the code, from the first table.
- A PWA reaches phones without app stores, which keeps the MVP to one codebase while capture is still being validated (SRS §1.2.3).
- Every part is mainstream and typed end to end (Pydantic → OpenAPI → generated TypeScript), which helps AI agents and students produce consistent code.

**Mitigation:**

| Risk | Mitigation |
|------|------------|
| More assembly than Django (auth, migrations, structure) | The constitution fixes the structure (AR-01..06, Technical Principle II); authentication is one decision (§9.1.4) built once in SS-US-01 |
| Async SQLAlchemy pitfalls (lazy loading, session sharing) | One session per request (AR-05); explicit loading (PF-02); lazy loading disabled on relationships |
| Two languages can let the contract drift | The TypeScript client is generated from the OpenAPI document and checked in the build (§9.2.3, API-08) |
| PWA limits on iOS | Paste works everywhere; a native shell stays an option if the capture metrics need it (§9.1.6) |
| Major-version churn (FastAPI, React, Vite) | Versions pinned in lock files; upgrades only through a §9 decision and a full test run |

#### 9.1.2 Architecture Style

**Status:** Accepted

**Question:** Should FFM be one deployable application or several services?

**Options**

| Option | Pros | Cons |
|--------|------|------|
| **A. Modular monolith** — one FastAPI backend with one package per Aggregate Root, one React frontend | Simple to build, test, deploy, and debug; transactions across entities are local (AR-05) | Module boundaries are kept by discipline, not by the network |
| B. Microservices (e.g. a separate AI service) | Independent scaling and deployment | Distributed transactions, more infrastructure, and more failure modes — no NFR needs them at MVP scale |

**Decision:** A modular monolith — one FastAPI backend with one package per Aggregate Root (constitution Technical Principle II) and one React PWA — serving all Families from a single deployment.

**Rationale:** Early simplicity for a one-developer MVP. The package-per-Aggregate-Root structure and the AI adapter (Technical Principle IX) allow extracting AI processing into a separate service later without rewriting fundamentals.

**Mitigation:**

| Risk | Mitigation |
|------|------------|
| Packages reach into each other's internals | A package uses another only through its `service.py` functions, never its models or queries directly |

#### 9.1.3 Multi-Tenancy Model

**Status:** Accepted

**Question:** How is Tenant isolation between Families (SRS BR-24) enforced?

**Options**

| Option | Pros | Cons |
|--------|------|------|
| A. Shared tables with `family_id`, filtered in the application only | Simple | One missed filter leaks another Family's data |
| **B. Shared tables with `family_id`, filtered in the application and by PostgreSQL Row-Level Security** | Two independent layers; a missed filter returns no rows instead of another Family's data; one schema to migrate | RLS policies must be written in migrations and tested; the request must set the Family for each transaction |
| C. One schema or database per Family | Strongest separation | Migrations run per Family; cross-Family ADMIN queries are hard; does not scale to many small Families (most are one or two Members) |

**Decision:** Option B.
- Every Family-owned table has `family_id UUID NOT NULL`, indexed first (PF-01).
- The application scopes every query through functions in `app/core/` (constitution AC-03).
- Each table has an RLS policy `family_id = current_setting('app.family_id')::uuid`; the request's transaction runs `SET LOCAL app.family_id = …` after authentication.
- The application's database role does not own the tables and has no `BYPASSRLS`.
- ADMIN platform operations (FM, UM) run through a separate, explicitly named code path with a second database role that may read only the operational columns they need (BR-24: never financial data).

**Rationale:** Most Families are small, so shared tables are the efficient model; Row-Level Security turns a forgotten filter from a data leak into an empty result.

**Mitigation:**

| Risk | Mitigation |
|------|------------|
| A table is added without a policy | A test lists every table with a `family_id` column and fails if it has no RLS policy |
| `SET LOCAL` missing in a background job | Jobs receive the Family ID and set it at the start of their own transaction, through the same helper |
| The ADMIN path becomes a back door | It has its own role and service functions, reviewed separately; its queries select operational columns only |

#### 9.1.4 Authentication Mechanism

**Status:** Accepted — token lifetimes and the exact cookie path are set in the SS-US-01 plan.

**Question:** How do Users sign in, and how does the browser hold their session?

**Options**

| Option | Pros | Cons |
|--------|------|------|
| A. Long-lived JWT in `localStorage` | Simplest | Readable by any injected script (XSS); cannot be revoked before it expires |
| **B. Short-lived access JWT in memory + rotating refresh token in an `HttpOnly` cookie, recorded server-side** | Scripts cannot read the refresh token; each device has its own revocable session (SS-US-01 EC-04, logout, Member removal); stateless checks on most requests | Two token kinds; a refresh endpoint and rotation logic to build |
| C. Server-side session cookie only | Simple revocation | Every request hits the session store; CSRF protection needed on all writes |
| D. External identity provider (Auth0, Cognito, Keycloak) | Mature features | Cost or extra infrastructure; data leaves the platform (SRS §4.5); less control over the SRS flows (verification, invitations) |

**Decision:** Option B.
- Passwords are hashed with Argon2id. For an unknown email, the login still runs one hash check, so response time does not reveal registered emails (SS-US-01 AC-05).
- Login returns a short-lived access JWT in the response body, kept in memory by the frontend, and sets a refresh token cookie (`HttpOnly`, `Secure`, `SameSite=Strict`, path limited to `/api/v1/auth`).
- Each refresh token belongs to a server-side session row (one per device). Refreshing rotates the token; reusing an old one revokes that session. Logout, Member removal (BR-23), and Family suspension (BR-16) revoke sessions.
- The access token carries the User ID, Family ID, Role, and session ID.

**Rationale:** Keeps the long-lived credential out of reach of scripts, supports independent sessions per device, and allows revocation, while most requests are verified without a database read.

**Mitigation:**

| Risk | Mitigation |
|------|------------|
| A Role change or suspension is not seen until the access token expires | Short access lifetime (minutes); suspension and removal revoke sessions, so the next refresh fails |
| CSRF on the refresh endpoint | `SameSite=Strict`, a cookie path limited to the auth endpoints, and same-origin deployment (§9.1.7) |
| Password guessing | Rate limiting on login (constitution API-04 `429`); lockout is out of scope until the SRS adds it (SS-US-01 spec) |

#### 9.1.5 AI Capability Approach Selection

**Status:** Partly accepted — the integration pattern is accepted; the approach per later capability and the provider are Proposed.

**Question:** Which AI approach — Classic AI, GenAI, Agentic AI, or a combination — should serve each AI capability, and through which model or provider?

SRS §3.16–§3.18 require AI-assisted data capture, financial analysis, and an AI Financial Assistant, under BR-34 (no change without User confirmation), BR-35 (only data the User may see), BR-36 (explained answers, facts vs estimates labelled), and BR-37 (no learning across Families). Each capability can be served by Classic AI, GenAI, Agentic AI, or a combination (see §1.4 for definitions).

| Capability | Classic AI | GenAI | Agentic AI | SRS trace |
|------------|:----------:|:-----:|:----------:|-----------|
| Natural-language Transaction capture | | ✓ | | §3.16 — ADC-US-01 `[MVP]` |
| Bank notification capture | ✓ | ✓ | | §3.16 — ADC-US-08 `[MVP]` (known bank formats can be parsed by rules first) |
| Receipt Information Extraction | ✓ | ✓ | | §3.16 — ADC-US-03 `[MVP]`, ADC-US-04 |
| Speech-to-text | | ✓ | | §3.16 — ADC-US-02 |
| Transaction Categorization | ✓ | ✓ | | §3.16 — ADC-US-01..04, ADC-US-06 (Category / Wallet suggestion) |
| Duplicate / incomplete record detection | ✓ | | | §3.16 — ADC-US-06 |
| Financial Anomaly Detection | ✓ | | | §3.17 — FI-US-01, FI-US-05 |
| Spending Pattern Analysis | ✓ | ✓ | | §3.17 — FI-US-01 |
| Cash Flow Forecasting | ✓ | | | §3.13, §3.17 — FP-US-08, FI-US-01 |
| Financial Insight Generation | | ✓ | | §3.17 — FI-US-01, FI-US-03 (BR-36) |
| Natural Language Financial Query | | ✓ | | §3.18 — AFA-US-01 |
| Financial Report Explanation | | ✓ | | §3.18, §3.19 — AFA-US-01 |
| Multi-step Financial Analysis | | ✓ | ✓ | §3.18 — AFA-US-01, AFA-US-06 |
| Goal-based Financial Planning Assistance | | ✓ | ✓ | §3.12, §3.13, §3.18 — AFA-US-06 |
| Proactive Financial Monitoring | ✓ | | ✓ | §3.17 — FI-US-05 |
| Natural Language Financial Operations | | ✓ | ✓ | §3.18 — AFA-US-07 (BR-34) |

**Decision (accepted):**
- **MVP capture (ADC-US-01, -03, -08)** uses GenAI: one multimodal LLM with **structured output** into the `TransactionDraft` Pydantic schema, plus the Family's Categories and Wallets as context. Duplicate detection (ADC-US-06) is a rule-based check in the service.
- **Integration pattern:** one adapter in `app/ai/` (constitution Technical Principle IX) with a timeout on every call; prompts contain only the data the request needs (AC-05, BR-35); results are always drafts confirmed by the User (BR-34). The Assistant's tools (AFA) call read-only service functions or create drafts — never writes.

**Decision (proposed):**
- **Provider:** a commercial multimodal LLM API with a no-training, no-retention data agreement. The choice waits for the data-residency review (SRS §4.5 [NEED CLARIFICATIONS]), which may require a provider or region that processes data in Vietnam.
- **Later capabilities** (FI, AFA, forecasting): approach chosen per capability when their Feature reaches the Design step.

**Rationale:** GenAI with structured output handles free-form Vietnamese and English input ("phở 50k", "2 triệu tiền học") without training data, which FFM does not have yet. The adapter keeps the provider replaceable once residency is settled.

**Mitigation:**

| Risk | Mitigation |
|------|------------|
| Per-call cost grows with Users | Rule-based parsing first for known bank notification formats; usage limits per Family; cost per capture tracked as a metric |
| Wrong extraction | Always a draft for the User to review (BR-34); feedback stored per Family (BR-37) |
| Provider outage | Manual entry keeps working (SRS §4.6); the adapter returns a clear "temporarily unavailable" error |
| Data residency rules out the chosen provider | Only the adapter changes |

#### 9.1.6 Client Platform

**Status:** Accepted

**Question:** Should the MVP reach phones as a web app (PWA) or a native app?

**Options**

| Option | Pros | Cons |
|--------|------|------|
| **A. PWA** — responsive React app, installable | One codebase for phone and desktop; no app-store review; instant updates; Android share target for bank notification text | iOS cannot share into a PWA (the User pastes instead); no home-screen widgets; limited background work |
| B. Native app with React Native / Expo, plus a web app | Best capture experience (share sheet on iOS too, camera, widgets) | Two clients to build; app-store releases slow the learning loop |
| C. Flutter | One codebase for iOS, Android, and web | Dart instead of TypeScript; Flutter web is weaker for a data-heavy app; no reuse of the generated TypeScript client |

**Decision:** A PWA for the MVP and Release 1. Revisit a native shell (Expo, reusing the TypeScript API client and translations) if the effortless-capture metric (SRS §1.2.3) shows iOS Users dropping off at capture.

**Rationale:** The MVP's job is to validate demand quickly (SRS §1.2.3); a PWA does that with one codebase. The share target covers Android, and paste covers iOS.

**Mitigation:**

| Risk | Mitigation |
|------|------------|
| iOS Users find capture slower | Quick-capture screen opens straight into a text field that accepts a pasted notification; measured by the capture metrics |

#### 9.1.7 Deployment and Environments

**Status:** Accepted for development and QC; the production hosting provider is Proposed.

**Question:** How are the environments run and packaged, and how do the browser and the API share an origin?

**Options**

| Option | Pros | Cons |
|--------|------|------|
| A. Processes on the host, no containers | Nothing to learn | Environments diverge; PostgreSQL installed by hand |
| **B. Docker Compose** — PostgreSQL, Mailpit, backend, and a reverse proxy serving the frontend build | Same images on the QC host and in production; one command to start; PostgreSQL in development without installation | Docker Desktop needed on developer machines |
| C. Kubernetes or a managed PaaS | Scaling and self-healing | Far beyond MVP needs; PaaS options may not host in Vietnam |

**Decision:** Option B.
- **Development:** PostgreSQL and Mailpit in Docker Compose; backend and frontend run on the host for fast reload and debugging, with the Vite dev server proxying `/api` to the backend.
- **QC (home LAN) and production:** the whole stack in Docker Compose. A reverse proxy (Caddy, which also obtains TLS certificates) serves the frontend build and forwards `/api` to the backend, so browser and API share one origin — no CORS, and the refresh cookie stays `SameSite=Strict` (§9.1.4).
- **HTTPS on the LAN:** the QC host serves `https://<HOST_IP>` with a certificate from Caddy's internal certificate authority, whose root each test device trusts once (RUNBOOK §5). Browsers refuse the `Secure` refresh cookie (§9.1.4) and PWA installation (§9.1.6) over plain HTTP, so the QC host must test what production does.
- **Production host (proposed):** a cloud provider with a data centre in Vietnam, confirmed by the data-residency review (SRS §4.5).

**Rationale:** One packaging for QC and production removes "works on my machine" problems, and same-origin serving simplifies both security and the frontend's API calls.

**Mitigation:**

| Risk | Mitigation |
|------|------------|
| Lost data on the single production host | Scheduled `pg_dump` backups copied off the host, with a tested restore (RUNBOOK) |
| Secrets leak through Compose files | Secrets only in a server-side `.env` file that is never committed; `deploy/.env.example` lists keys without values |

### 9.2 Backend Decisions

#### 9.2.1 Money Representation

**Status:** Accepted

**Question:** How are monetary amounts stored, calculated, and exchanged?

**Options**

| Option | Pros | Cons |
|--------|------|------|
| A. Integer minor units (e.g. cents) | Exact; simple | VND has no minor unit while USD has two, so the scale differs per currency; exchange rates need more precision anyway |
| **B. Decimal with a fixed scale** — `NUMERIC(19,4)` in the database, `Decimal` in Python, decimal strings in JSON | Exact; one scale for every currency and for converted amounts | JSON numbers cannot be used; the frontend must not compute with them |
| C. Floating point | Convenient | Rounding errors in balances and totals — unacceptable for money |

**Decision:** Option B. Every amount is paired with an ISO 4217 currency code. Rounding to the currency's display precision happens only when presenting or when a Business Rule says so (e.g. splitting an expense: the remainder goes to the payer). Exchange rates are `NUMERIC(19,8)`. Gold and other quantities are stored as `NUMERIC` with their unit (constitution Technical Principle VI).

**Rationale:** One exact representation for every currency; totals and conversions are computed only in the backend.

**Mitigation:**

| Risk | Mitigation |
|------|------------|
| A float slips in (JSON parsing, frontend maths) | Pydantic `Decimal` fields with string serialisation; frontend formatting only through shared helpers (FE-11); tests with values such as 0.1 + 0.2 |

#### 9.2.2 Primary Keys

**Status:** Accepted

**Question:** What type are primary keys?

**Options**

| Option | Pros | Cons |
|--------|------|------|
| A. Auto-increment integers | Small, fast, ordered | Guessable and reveal volumes; IDs collide when importing or merging data |
| **B. UUID version 4, generated by the application** | Not guessable; created before the insert, so drafts and related rows can be built in one step | Larger indexes; random order spreads index writes |
| C. UUID version 7 (time-ordered) | Index-friendly and not guessable | Needs Python 3.14 or an extra library, and PostgreSQL 18 for database-side generation |

**Decision:** Option B, `id UUID` generated in Python.

**Rationale:** Non-guessable IDs support the "another Family's resource is a 404" rule (AC-03), and the index cost is irrelevant at MVP scale.

**Mitigation:**

| Risk | Mitigation |
|------|------------|
| Index fragmentation at larger scale | Switch new IDs to UUIDv7 when the runtime supports it; the column type stays the same |

#### 9.2.3 API Contract and Frontend Client Generation

**Status:** Accepted

**Question:** How does the frontend stay in step with the API?

**Options**

| Option | Pros | Cons |
|--------|------|------|
| A. Hand-written TypeScript types and `fetch` calls | No tooling | Drifts silently from the backend |
| **B. `openapi-typescript` types + `openapi-fetch` client, generated from FastAPI's OpenAPI document** | Small runtime; fully typed paths, parameters, and responses; regenerating is one command | Generated code to commit and keep current |
| C. A full generator such as Orval (client plus React Query hooks) | Less hand-written code | Larger generated surface and configuration; harder to read for students |

**Decision:** Option B. `npm run api:generate` reads the backend's OpenAPI document and writes `frontend/src/api/schema.d.ts`; components use small TanStack Query hooks around the typed client (FE-08). CI fails if the generated file differs from what the backend produces.

**Rationale:** The contract stays checked by the TypeScript compiler with the smallest amount of generated code.

**Mitigation:**

| Risk | Mitigation |
|------|------------|
| Forgotten regeneration | CI check (constitution API-08) |

#### 9.2.4 Background Jobs

**Status:** Proposed — confirmed by the first story that needs work after the response: UM-US-01 (verification email) or ADC-US-03 (receipt extraction).

**Question:** How does work run outside the request (emails, AI extraction, recurring Transactions, Notifications)?

**Options**

| Option | Pros | Cons |
|--------|------|------|
| A. FastAPI `BackgroundTasks` | Built in; no new parts | Lost if the process restarts; no retries or scheduling |
| **B. A PostgreSQL-backed job queue (e.g. Procrastinate)** | Durable, with retries and scheduled jobs; no new infrastructure; a job can be enqueued in the same transaction as the data that triggers it | Throughput limited compared with a broker — far above MVP needs |
| C. Celery or arq with Redis | Mature and fast | Adds Redis to every environment |

**Decision (proposed):** Option B, running a worker process from the same backend image.

**Rationale:** Durable jobs with no extra infrastructure, and enqueuing in the same transaction means an email or extraction is never lost or sent for data that was rolled back.

**Mitigation:**

| Risk | Mitigation |
|------|------------|
| A job runs without its Family scope | Jobs carry the Family ID and set it first (§9.1.3) |

### 9.3 Frontend Decisions

#### 9.3.1 Internationalisation

**Status:** Accepted

**Question:** Which library provides the Vietnamese and English interface (SRS §5.4)?

**Options**

| Option | Pros | Cons |
|--------|------|------|
| **A. i18next with react-i18next** | Most widely used; plurals and interpolation; namespaces load per screen; typed keys with TypeScript | Some configuration |
| B. FormatJS (react-intl) | ICU message format; strong formatting | More verbose API |
| C. Lingui | Small; extracts messages from code | Smaller community |

**Decision:** Option A, with translation files `vi` and `en` in `frontend/src/locales/` and typed keys, so a missing or misspelt key fails the type check (FE-10). Numbers, amounts, and dates use the browser's `Intl` APIs through shared helpers (FE-11).

**Rationale:** The mainstream choice with the most examples for students and AI agents; typed keys turn missing translations into build errors.

#### 9.3.2 PWA Tooling

**Status:** Accepted

**Question:** How is the app made installable and able to receive shared text?

**Options**

| Option | Pros | Cons |
|--------|------|------|
| **A. `vite-plugin-pwa`** | Generates the manifest and the service worker (Workbox) from the Vite build | One more plugin |
| B. Hand-written manifest and service worker | No dependency | Caching and update logic are easy to get wrong |

**Decision:** Option A. The manifest declares a `share_target` that opens the quick-capture screen with the shared text (ADC-US-08). The service worker caches the app shell only — never API responses with financial data.

**Rationale:** Correct caching and updates with little code; keeping financial data out of the cache protects shared devices.

---

## 10. Product Metrics

### 10.1 Purpose

Product Metrics define how the success and effectiveness of the PFM product are measured during real-world usage.
These metrics help stakeholders evaluate whether the product is delivering user value, supporting financial behavior change, and operating reliably over time.
Metrics are collected and monitored across releases to support data-driven product decisions and continuous improvement.
Metrics are non-functional outcomes and are independent of any specific feature implementation.

### 10.2 Metric Categories

The PFM product adopts four main categories of product metrics:

1. **Adoption & Engagement Metrics** — Measure how users adopt and actively use the system.
2. **Financial Behavior Metrics** — Measure whether users achieve better financial management outcomes through the product.
3. **Operational Quality Metrics** — Measure reliability and stability of the system.
4. **Notification & Awareness Metrics** — Measure whether system signals effectively reach the user.

Each metric includes a definition and a measurement scope.

### 10.3 Core Metrics for PFM

#### 10.3.1 Adoption and Engagement Metrics

| Metric | Description |
|--------|-------------|
| MAU – Monthly Active Users | Number of distinct users performing at least one meaningful financial action per month (e.g., add transaction, create wallet, edit budget). |
| DAU/MAU Ratio | Measures product stickiness and recurring behavior. |
| Retention Rate (D30) | Percentage of users still active 30 days after registration. |
| Average Transactions per Active User per Month | Indicates depth of usage. |
| Report Views per User | Measures engagement with insight-driven features. |

#### 10.3.2 Financial Behavior Improvement Metrics

| Metric | Description |
|--------|-------------|
| Budget Compliance Rate | % of months where spending stays within configured budgets. |
| Savings Goal Success Rate | % of users achieving at least one FinancialGoal. |
| Recurring Expense Capture Rate | % of recurring expenses logged in the system. |
| Expense Categorization Coverage | % of transactions categorized. |
| Net Savings Change Trend | Average increase/decrease in net savings over time (self-reported). |

> These metrics reflect behavioral outcome, not financial advice.

#### 10.3.3 Operational Quality Metrics

| Metric | Description |
|--------|-------------|
| System Availability | % uptime measured monthly. |
| Failed Transaction Write Rate | % API requests to `/transactions` resulting in error. |
| Average API Response Time | End-to-end latency for core operations. |
| Data Consistency Incidents | Number of cases where balance or totals are incorrect. |
| Backup Success Rate | % successful backup cycles. |

#### 10.3.4 Notification and Awareness Metrics

| Metric | Description |
|--------|-------------|
| Notification Delivery Success Rate | % notifications successfully delivered. |
| Notification Open/Interaction Rate | % users opening or viewing notifications. |
| Critical Alert Acknowledgement Rate | % of high-priority alerts acknowledged. |

### 10.4 MVP Metric Measurement Scope

During MVP, only lightweight metrics may be collected, such as:
- Active user counts
- Transaction activity volume
- Report view counts
- System availability

Advanced financial-behavior metrics may be introduced in later releases.

### 10.5 Privacy and Ethics Considerations

- Metrics are stored and processed anonymously or pseudonymously.
- No financial advice inference is performed.
- Users maintain full ownership of financial data.
- Metrics collection follows applicable privacy policies.

### 10.6 Technical Observability

**Logging | Tracing | Alerting**

*(To be defined)*

---

## 11. Future Enhancements

- Recurring transactions
- Advanced analytics
- Migration to microservices when required

---

## 12. Appendix

- Architecture diagrams (draw.io)
- Optional PlantUML definitions

---

## 13. External Integrations
