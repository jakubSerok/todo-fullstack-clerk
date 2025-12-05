 # Aplikacja Todo Fullstack z Autentykacją

Nowoczesna, pełnoprawna aplikacja do zarządzania zadaniami zbudowana w oparciu o Next.js, Clerk do autentykacji oraz Prismę z PostgreSQL do przechowywania danych. Projekt prezentuje kompleksowy przepływ uwierzytelniania z kontrolą dostępu opartą na rolach oraz funkcjonalnością subskrypcji.

## 🚀 Funkcjonalności

- 🔐 **Bezpieczna autentykacja** - Wykorzystanie platformy Clerk
- 📝 **Zarządzanie zadaniami** - Tworzenie, odczyt, aktualizacja i usuwanie zadań
- 👥 **Role użytkowników** - Administrator i zwykły użytkownik
- 💳 **System subskrypcji** - Funkcje premium dostępne w ramach subskrypcji
- ✨ **Nowoczesny interfejs** - Zbudowany z użyciem Tailwind CSS i Radix UI
- 🛠 **TypeScript** - W pełni typowany kod źródłowy
- 🔄 **Aktualizacje w czasie rzeczywistym** - Natychmiastowe odświeżanie interfejsu

## 🛠 Stos technologiczny

- **Frontend**: Next.js 14, React 18, TypeScript
- **Stylowanie**: Tailwind CSS
- **Komponenty UI**: Radix UI, shadcn/ui
- **Autentykacja**: Clerk
- **Baza danych**: PostgreSQL z ORM Prisma
- **Wdrożenie**: Zalecane Vercel

## 🚀 Rozpoczęcie pracy

### Wymagania wstępne

- Node.js 18+ oraz npm/yarn
- Baza danych PostgreSQL
- Konto w serwisie Clerk do autentykacji

### Instalacja

1. Sklonuj repozytorium:
   ```bash
   git clone https://github.com/jakubSerok/todo-fullstack-clerk.git
   cd todo-fullstack-clerk
   ```

2. Zainstaluj zależności:
   ```bash
   npm install
   # lub
   yarn
   ```

3. Skonfiguruj zmienne środowiskowe:
   ```env
   # Clerk
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=twoj_klucz_publiczny_clerk
   CLERK_SECRET_KEY=twoj_tajny_klucz_clerk
   
   # Baza danych
   DATABASE_URL="postgresql://uzytkownik:haslo@localhost:5432/todoapp?schema=public"
   
   # Opcjonalne: Ustaw na "true" w produkcji
   NEXT_PUBLIC_CLERK_SIGN_IN_URL=/logowanie
   NEXT_PUBLIC_CLERK_SIGN_UP_URL=/rejestracja
   NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/panel
   NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/panel
   ```

4. Skonfiguruj bazę danych:
   ```bash
   npx prisma migrate dev --name init
   ```

5. Uruchom serwer deweloperski:
   ```bash
   npm run dev
   # lub
   yarn dev
   ```

   Otwórz [http://localhost:3000](http://localhost:3000) w przeglądarce, aby zobaczyć rezultat.

## 🏗 Struktura projektu

```
.
├── app/                    # Strony i układy routera aplikacji
│   ├── (authenticated)/    # Chronione ścieżki
│   │   ├── admin/         # Panel administratora
│   │   ├── dashboard/     # Panel użytkownika
│   │   └── subscribe/     # Strona subskrypcji
│   ├── api/               # Endpointy API
│   └── ...
├── components/            # Komponenty wielokrotnego użytku
├── lib/                   # Funkcje i konfiguracje pomocnicze
├── prisma/                # Schemat bazy danych i migracje
└── public/                # Pliki statyczne
```

## 📝 Licencja

Ten projekt jest dostępny na licencji MIT - szczegóły w pliku [LICENSE](LICENSE).

## 🙏 Podziękowania

- [Dokumentacja Next.js](https://nextjs.org/docs)
- [Dokumentacja Clerk](https://clerk.com/docs)
- [Dokumentacja Prisma](https://www.prisma.io/docs)

---

