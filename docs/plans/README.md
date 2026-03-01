# Frontend Documentation Index

Dokumentasi lengkap untuk Multi-Role News Portal Frontend.

---

## 📚 Daftar Dokumentasi

### 1. Product Requirements Document (PRD)
**File:** `2026-03-01-multi-role-news-portal-prd.md`

Dokumen PRD lengkap yang mencakup:
- ✅ Ringkasan eksekutif dan kriteria keberhasilan
- ✅ User stories untuk semua role (Reader, Journalist, Editor)
- ✅ Spesifikasi teknis dan arsitektur sistem
- ✅ Data models dan TypeScript types
- ✅ Roadmap peluncuran bertahap
- ✅ Testing strategy

**Status:** ✅ Phase 1 MVP Completed

---

### 2. Sequence Diagrams
**File:** `2026-03-01-sequence-diagrams.md`

Diagram alur user untuk semua fitur utama:
- 🔐 Authentication Flow (Login, Register, Logout)
- 📖 Reader Features (Read, Bookmark)
- ✍️ Journalist Features (Create, Submit, View Stats)
- 👁️ Editor Features (Review, Approve/Reject, Manage Categories)
- 🚪 Protected Route Flow
- 🔒 Permission-Based UI Flow
- 📄 Article Lifecycle Flow

**Total Diagrams:** 10 sequence diagrams

---

### 3. Frontend Architecture Guide
**File:** `2026-03-01-frontend-architecture.md`

Dokumentasi arsitektur lengkap untuk frontend developer:

#### 📊 Architecture Diagrams
- High-level architecture overview
- Data flow diagrams (Auth, Articles, Permissions)
- State management architecture
- Component hierarchy tree
- API layer architecture (Dual mode)

#### 🏗️ Technical Specifications
- Tech stack overview (React 19, Vite 7, Tailwind 4, etc.)
- Project structure with explanations
- Routing architecture with protection flow
- State management decision tree
- Permission system matrix

#### 🔄 Feature Workflows
- Complete login to article view flow
- Journalist create article flow
- Editor review flow
- Bookmark management flow

#### 🧪 Testing & Quality
- Testing pyramid
- Test coverage by layer
- Example test structure
- Critical E2E flows

#### ⚡ Performance
- Bundle analysis pie chart
- Optimization strategies
- Performance checklist

#### 🚀 Deployment
- Build process flowchart
- Deployment checklist
- CI/CD pipeline suggestion

#### 🛠️ Development
- Development workflow
- Environment setup
- Testing credentials
- Code style & conventions
- Troubleshooting guide
- Debug tools

**Total Mermaid Diagrams:** 20+ diagrams

---

## 🎯 Quick Start untuk Kontributor Baru

### 1. Setup Environment
```bash
# Clone repository
git clone <repository-url>
cd belajar-auth

# Install dependencies
yarn install

# Setup environment
cd packages/fe
cp .env.example .env
```

### 2. Start Development
```bash
# Start frontend dev server
yarn dev

# Or from root (both FE + BE)
cd ../..
yarn dev
```

### 3. Login Credentials (Mock API)
```
Reader:    reader@example.com / password
Journalist: journalist@example.com / password
Editor:    editor@example.com / password
```

### 4. Documentation to Read First
1. **Start Here:** `2026-03-01-frontend-architecture.md` - Section 1-4
2. **Understand Flows:** `2026-03-01-sequence-diagrams.md`
3. **Feature Specs:** `2026-03-01-multi-role-news-portal-prd.md` - Section 2

---

## 📁 File Structure

```
docs/plans/
├── README.md                              # This file - Documentation index
├── 2026-03-01-multi-role-news-portal-prd.md    # Product requirements
├── 2026-03-01-sequence-diagrams.md        # User flow diagrams
└── 2026-03-01-frontend-architecture.md    # Technical architecture
```

---

## 🔗 External Resources

### Core Technologies
- [React 19 Documentation](https://react.dev/)
- [React Router v7](https://reactrouter.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)

### State Management
- [Zustand](https://zustand-demo.pmnd.rs/)
- [SWR](https://swr.vercel.app/)

### UI & Styling
- [Tailwind CSS v4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Radix UI](https://www.radix-ui.com/)

### Testing
- [Vitest](https://vitest.dev/)
- [Testing Library](https://testing-library.com/)
- [Playwright](https://playwright.dev/)

### Diagrams
- [Mermaid Documentation](https://mermaid.js.org/)
- [Mermaid Live Editor](https://mermaid.live/)

---

## 📊 Documentation Statistics

| Document | Lines | Diagrams | Sections | Last Updated |
|----------|-------|----------|----------|--------------|
| PRD | 543 | 0 | 10 | 2026-03-01 |
| Sequence Diagrams | 497 | 10 | 7 | 2026-03-01 |
| Architecture | 1095 | 20+ | 16 | 2026-03-01 |
| **Total** | **2135** | **30+** | **33** | **2026-03-01** |

---

## 🎓 Learning Path

### For New Frontend Developers

#### Week 1: Setup & Basics
- [ ] Setup development environment
- [ ] Read Architecture Guide Section 1-3
- [ ] Understand project structure
- [ ] Run the app and test all roles

#### Week 2: Deep Dive
- [ ] Read Architecture Guide Section 4-7
- [ ] Study state management approach
- [ ] Understand permission system
- [ ] Read Sequence Diagrams

#### Week 3: Contribution
- [ ] Pick a small feature/bug fix
- [ ] Follow checklist in Architecture Guide
- [ ] Write tests for your changes
- [ ] Submit PR

#### Week 4: Advanced
- [ ] Read Architecture Guide Section 8-16
- [ ] Understand performance optimization
- [ ] Learn deployment process
- [ ] Contribute larger feature

---

## ✅ Checklist for Adding New Features

Refer to **Architecture Guide Section 12** for detailed checklists:

### New Page
- [ ] Create page component
- [ ] Add route
- [ ] Add to ProtectedRoute if needed
- [ ] Add loader if needed
- [ ] Test access control

### New API Endpoint
- [ ] Add to mock-api.ts
- [ ] Add to real API service
- [ ] Create/Update hook
- [ ] Test with mock data
- [ ] Update types

### New Permission
- [ ] Add to PERMISSIONS matrix
- [ ] Update role permissions
- [ ] Add helper function if needed
- [ ] Update components

### New Component
- [ ] Create in appropriate folder
- [ ] Export from folder
- [ ] Add Storybook story (optional)
- [ ] Test different states

---

## 🤝 Contributing

1. **Fork** the repository
2. **Create branch** from `main`
3. **Implement** your changes
4. **Test** thoroughly
5. **Submit PR** with clear description

### PR Checklist
- [ ] Code follows style guide
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] Build passes (`yarn build`)
- [ ] Lint passes (`yarn lint:fe`)

---

## 📞 Support

For questions or issues:
1. Check **Troubleshooting** section in Architecture Guide
2. Review existing documentation
3. Ask in team channels
4. Create GitHub issue

---

**Maintained By:** Frontend Team  
**Last Updated:** 2026-03-01  
**Version:** 1.1

---

## 📝 Changelog

### v1.1 (2026-03-01)
- ✅ Added comprehensive architecture diagrams with Mermaid
- ✅ Added state management decision tree
- ✅ Added 4 feature workflow diagrams
- ✅ Added testing strategy section
- ✅ Added performance optimization guide
- ✅ Added deployment checklist
- ✅ Added CI/CD pipeline suggestion
- ✅ Expanded troubleshooting section

### v1.0 (2026-03-01)
- ✅ Initial documentation
- ✅ PRD completed
- ✅ Sequence diagrams completed
- ✅ Basic architecture guide
