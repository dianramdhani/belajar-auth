# Sequence Diagrams - Multi-Role News Portal

Dokumen ini berisi sequence diagram untuk fitur-fitur utama dari sudut pandang user.

---

## 1. Authentication Flow

### 1.1 Login Flow (Semua Role)

```mermaid
sequenceDiagram
    autonumber
    participant U as User
    participant FE as Frontend
    participant API as Mock API
    participant LS as LocalStorage

    U->>FE: Masukkan email & password
    U->>FE: Klik "Sign In"
    
    FE->>API: POST /auth/login(credentials)
    Note over API: Validasi email & password
    
    alt Credentials Valid
        API-->>FE: Return user + token
        FE->>LS: Simpan token
        FE->>FE: Cek role user
        
        alt Role = Reader
            FE->>FE: Redirect ke /dashboard/reader
        else Role = Journalist
            FE->>FE: Redirect ke /dashboard/journalist
        else Role = Editor
            FE->>FE: Redirect ke /dashboard/editor
        end
        
        FE-->>U: Tampilkan dashboard
    else Credentials Invalid
        API-->>FE: Error 401
        FE-->>U: Tampilkan error message
    end
```

### 1.2 Register Flow

```mermaid
sequenceDiagram
    autonumber
    participant U as User
    participant FE as Frontend
    participant API as Mock API
    participant LS as LocalStorage

    U->>FE: Isi form (nama, email, password, role)
    U->>FE: Klik "Create Account"
    
    FE->>API: POST /auth/register(data)
    Note over API: Cek email sudah ada?
    
    alt Email Belum Terdaftar
        API-->>FE: Return user + token
        FE->>LS: Simpan token
        FE->>FE: Redirect berdasarkan role
        FE-->>U: Tampilkan dashboard
    else Email Sudah Terdaftar
        API-->>FE: Error 409
        FE-->>U: Tampilkan error "Email sudah terdaftar"
    end
```

### 1.3 Logout Flow

```mermaid
sequenceDiagram
    autonumber
    participant U as User
    participant FE as Frontend
    participant API as Mock API
    participant LS as LocalStorage

    U->>FE: Klik menu user
    FE-->>U: Tampilkan dropdown menu
    U->>FE: Klik "Log out"
    
    FE->>API: POST /auth/logout()
    Note over API: (Optional) Invalidate token
    
    API-->>FE: OK
    FE->>LS: Hapus token
    FE->>FE: Update auth state
    FE-->>U: Redirect ke homepage
```

---

## 2. Reader Features

### 2.1 Baca Artikel (Public)

```mermaid
sequenceDiagram
    autonumber
    participant U as User (Reader)
    participant FE as Frontend
    participant API as Mock API

    U->>FE: Buka homepage
    FE->>API: GET /articles?limit=10
    API-->>FE: Return list artikel
    
    FE-->>U: Tampilkan artikel list
    
    U->>FE: Klik artikel
    FE->>API: GET /articles/:id
    Note over API: Increment view count
    API-->>FE: Return detail artikel
    
    alt User Logged In
        FE->>API: POST /reading-history
        Note over API: Catat history baca
    end
    
    FE-->>U: Tampilkan detail artikel
```

### 2.2 Bookmark Artikel

```mermaid
sequenceDiagram
    autonumber
    participant U as User (Reader)
    participant FE as Frontend
    participant API as Mock API

    U->>FE: Buka artikel
    FE->>API: GET /articles/:id
    API-->>FE: Return artikel
    
    FE-->>U: Tampilkan artikel + bookmark button
    
    U->>FE: Klik bookmark icon
    FE->>API: POST /bookmarks { articleId }
    Note over API: Simpan bookmark
    API-->>FE: Return bookmark
    
    FE->>FE: Update UI (icon filled)
    FE-->>U: Tampilkan "Bookmarked"
    
    Note over U: Later...
    U->>FE: Buka /bookmarks
    FE->>API: GET /bookmarks
    API-->>FE: Return saved articles
    FE-->>U: Tampilkan bookmark list
```

### 2.3 Hapus Bookmark

```mermaid
sequenceDiagram
    autonumber
    participant U as User (Reader)
    participant FE as Frontend
    participant API as Mock API

    U->>FE: Buka /bookmarks
    FE->>API: GET /bookmarks
    API-->>FE: Return bookmark list
    FE-->>U: Tampilkan bookmark list
    
    U->>FE: Klik bookmark icon (filled)
    FE->>API: DELETE /bookmarks/:articleId
    Note over API: Hapus bookmark
    API-->>FE: OK
    
    FE->>FE: Remove dari list
    FE-->>U: Tampilkan "Bookmark removed"
```

---

## 3. Journalist Features

### 3.1 Buat Artikel Baru

```mermaid
sequenceDiagram
    autonumber
    participant U as User (Journalist)
    participant FE as Frontend
    participant API as Mock API

    U->>FE: Buka dashboard
    FE->>API: GET /articles/my
    API-->>FE: Return user articles
    FE-->>U: Tampilkan dashboard + stats
    
    U->>FE: Klik "New Article"
    FE-->>U: Tampilkan form create
    
    U->>FE: Isi form (judul, kategori, konten)
    U->>FE: Klik "Save as Draft"
    
    FE->>API: POST /articles { title, content, categoryId, status: 'draft' }
    Note over API: Create artikel
    API-->>FE: Return new article
    
    FE-->>U: Redirect ke /articles/my
```

### 3.2 Submit Artikel untuk Review

```mermaid
sequenceDiagram
    autonumber
    participant U as User (Journalist)
    participant FE as Frontend
    participant API as Mock API

    U->>FE: Buka My Articles
    FE->>API: GET /articles/my
    API-->>FE: Return user articles
    FE-->>U: Tampilkan list artikel
    
    U->>FE: Klik artikel draft
    FE->>API: GET /articles/:id
    API-->>FE: Return artikel detail
    FE-->>U: Tampilkan editor
    
    U->>FE: Edit konten
    U->>FE: Klik "Submit for Review"
    
    FE->>API: PATCH /articles/:id { status: 'pending' }
    Note over API: Update status
    API-->>FE: Return updated article
    
    FE-->>U: Tampilkan "Submitted for review"
```

### 3.3 Lihat Statistik Artikel

```mermaid
sequenceDiagram
    autonumber
    participant U as User (Journalist)
    participant FE as Frontend
    participant API as Mock API

    U->>FE: Buka dashboard
    FE->>API: GET /articles/my
    API-->>FE: Return articles + viewCount
    FE->>FE: Calculate stats (total, published, views)
    FE-->>U: Tampilkan stats cards
    
    U->>FE: Lihat artikel list
    Note over FE: Setiap artikel menampilkan view count
    FE-->>U: Tampilkan views per artikel
```

---

## 4. Editor Features

### 4.1 Review Queue - Approve Artikel

```mermaid
sequenceDiagram
    autonumber
    participant U as User (Editor)
    participant FE as Frontend
    participant API as Mock API

    U->>FE: Buka dashboard
    FE->>API: GET /articles/pending
    API-->>FE: Return pending articles
    FE-->>U: Tampilkan review queue
    
    U->>FE: Klik artikel untuk review
    FE->>API: GET /articles/:id
    API-->>FE: Return artikel detail
    FE-->>U: Tampilkan preview + action buttons
    
    U->>FE: Klik "Approve"
    FE->>FE: Show confirm dialog
    U->>FE: Confirm
    
    FE->>API: PATCH /articles/:id { status: 'published' }
    Note over API: Update status + publishedAt
    API-->>FE: Return published article
    
    FE->>FE: Refresh queue
    FE-->>U: Tampilkan "Article approved"
```

### 4.2 Review Queue - Reject Artikel

```mermaid
sequenceDiagram
    autonumber
    participant U as User (Editor)
    participant FE as Frontend
    participant API as Mock API

    U->>FE: Buka review queue
    FE->>API: GET /articles/pending
    API-->>FE: Return pending articles
    FE-->>U: Tampilkan list
    
    U->>FE: Klik artikel untuk review
    FE->>API: GET /articles/:id
    API-->>FE: Return artikel detail
    FE-->>U: Tampilkan preview
    
    U->>FE: Klik "Reject"
    FE-->>U: Tampilkan modal rejection reason
    
    U->>FE: Isi rejection reason
    U->>FE: Submit reject
    
    FE->>API: PATCH /articles/:id { status: 'rejected', rejectionReason }
    Note over API: Update status
    API-->>FE: Return rejected article
    
    FE->>FE: Refresh queue
    FE-->>U: Tampilkan "Article rejected"
```

### 4.3 Manage Categories

```mermaid
sequenceDiagram
    autonumber
    participant U as User (Editor)
    participant FE as Frontend
    participant API as Mock API

    U->>FE: Buka "Manage Categories"
    FE->>API: GET /categories
    API-->>FE: Return category list
    FE-->>U: Tampilkan categories
    
    alt Create Category
        U->>FE: Klik "Add Category"
        FE-->>U: Tampilkan form
        U->>FE: Isi nama kategori
        U->>FE: Submit
        
        FE->>API: POST /categories { name }
        Note over API: Create category
        API-->>FE: Return new category
        
        FE->>FE: Add to list
        FE-->>U: Tampilkan "Category created"
    else Delete Category
        U->>FE: Klik delete icon
        FE->>FE: Show confirm dialog
        U->>FE: Confirm
        
        FE->>API: DELETE /categories/:id
        Note over API: Delete category
        API-->>FE: OK
        
        FE->>FE: Remove from list
        FE-->>U: Tampilkan "Category deleted"
    end
```

---

## 5. Protected Route Flow

### 5.1 Akses Halaman Protected (Unauthorized)

```mermaid
sequenceDiagram
    autonumber
    participant U as User (Not Logged In)
    participant FE as Frontend
    participant LS as LocalStorage

    U->>FE: Akses /dashboard/reader
    
    FE->>LS: Check token
    LS-->>FE: No token
    
    FE->>FE: Redirect to /login
    FE-->>U: Tampilkan login page
```

### 5.2 Akses Halaman Protected (Wrong Role)

```mermaid
sequenceDiagram
    autonumber
    participant U as User (Reader)
    participant FE as Frontend
    participant LS as LocalStorage

    U->>FE: Akses /dashboard/editor
    
    FE->>LS: Check token
    LS-->>FE: Token exists
    
    FE->>FE: Check user role
    Note over FE: allowedRoles = [EDITOR]
    Note over FE: user.role = READER
    
    FE->>FE: Redirect to /unauthorized
    FE-->>U: Tampilkan "Unauthorized Access" page
```

---

## 6. Permission-Based UI Flow

### 6.1 Conditional Button Rendering

```mermaid
sequenceDiagram
    autonumber
    participant U as User
    participant FE as Frontend
    participant PS as Permission System

    U->>FE: Buka artikel page
    FE->>PS: Check permission('edit:own_article')
    PS-->>FE: true/false
    
    alt Has Permission
        FE-->>U: Tampilkan "Edit" button
    else No Permission
        FE-->>U: Hide "Edit" button
    end
    
    FE->>PS: Check permission('bookmark:article')
    PS-->>FE: true
    
    FE-->>U: Tampilkan bookmark button
```

---

## 7. Article Status Flow

### 7.1 Article Lifecycle

```mermaid
sequenceDiagram
    autonumber
    participant J as Journalist
    participant E as Editor
    participant FE as Frontend
    participant API as Mock API

    J->>FE: Create article (draft)
    FE->>API: POST /articles { status: 'draft' }
    API-->>FE: Created
    
    J->>FE: Submit for review
    FE->>API: PATCH /articles/:id { status: 'pending' }
    API-->>FE: Updated
    
    Note over E: Notification (future)
    E->>FE: Open review queue
    FE->>API: GET /articles/pending
    API-->>FE: Pending list
    
    E->>FE: Review article
    alt Approve
        E->>FE: Click "Approve"
        FE->>API: PATCH /articles/:id { status: 'published' }
        API-->>FE: Published
        FE-->>J: Article is now public
    else Reject
        E->>FE: Click "Reject" + reason
        FE->>API: PATCH /articles/:id { status: 'rejected' }
        API-->>FE: Rejected
        FE-->>J: Article rejected with feedback
    end
```

---

## Ringkasan

| Flow | Actor | Endpoint Utama |
|------|-------|----------------|
| Login | All | POST /auth/login |
| Register | All | POST /auth/register |
| Logout | All | POST /auth/logout |
| Read Articles | All | GET /articles |
| Bookmark | Reader+ | POST/DELETE /bookmarks |
| Create Article | Journalist+ | POST /articles |
| Submit Review | Journalist+ | PATCH /articles/:id |
| Review Queue | Editor | GET /articles/pending |
| Approve/Reject | Editor | PATCH /articles/:id |
| Manage Categories | Editor | GET/POST/DELETE /categories |
