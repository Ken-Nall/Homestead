# Homestead Coding Standards

## 1. Language & Tooling
- **Primary Language**: TypeScript (strict mode)
- **Linter**: ESLint with Airbnb base config
- **Formatter**: Prettier (2 spaces, single quotes)
- **Build Tool**: ESBuild

## 2. TypeScript Configuration
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  }
}
```

## 3. Web Components Standards
- **Naming**: `<module>-<element>` (e.g. `asset-card`, `project-list`)
- **Attributes**: Use kebab-case for public API
- **Properties**: Use TypeScript accessors for reactivity
- **Styling**: Shadow DOM scoped CSS (no global styles)

## 4. State Management
- **Pattern**: Observable store (centralized application state)
- **Immutable Updates**: Always return new state objects
- **Reactivity**: Manual subscription model (no frameworks)

## 5. Data Access Layer
- **IndexedDB Access**:
  - Use localForage abstraction
  - Repository pattern per domain object
  - Async operations only
- **Example Repository**:
  ```typescript
  class AssetRepository {
    async create(asset: Asset): Promise<string> {
      return localforage.setItem(`asset_${asset.id}`, asset);
    }
    
    async get(id: string): Promise<Asset | null> {
      return localforage.getItem(`asset_${id}`);
    }
  }
  ```

## 6. Testing Requirements
- **Unit Tests**: 100% coverage for core algorithms (priority, health)
- **Component Tests**: All Web Components with Testing Library
- **Storage Tests**: Mock IndexedDB with fake-indexeddb
- **Naming**: `*.test.ts` suffix for test files

## 7. Performance Practices
- **Lazy Loading**: Dynamic imports for non-core modules
- **Memoization**: Cache expensive calculations
- **Virtualization**: Use for lists >100 items
- **Web Workers**: Offload search indexing

## 8. Code Organization
```plaintext
src/
├── core/               # Domain models and business logic
│   ├── models/         # Asset, Project, Task, etc.
│   ├── services/       # PriorityService, HealthService
│   └── store.ts        # Central state store
├── data/               # Data access layer
│   ├── repositories/  # AssetRepo, ProjectRepo
│   └── db.ts           # IndexedDB setup
├── ui/                 # UI components
│   ├── components/     # Reusable Web Components
│   ├── modules/        # Feature-specific components
│   └── layouts/        # Application layouts
├── utils/              # Utilities and helpers
└── index.ts            # Application entry point
```

## 9. Documentation Standards
- **JSDoc**: Required for all public methods
- **Complex Logic**: Inline comments explaining algorithms
- **Component Props**: Document in README.md per component

## 10. Commit Conventions
- **Format**: `<type>(<scope>): <description>`
- **Types**: feat, fix, docs, style, refactor, test, chore
- **Example**: `feat(assets): implement asset creation UI`