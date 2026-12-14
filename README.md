# samir-ahmedin.de – Portfolio

Landing page with an overview of my projects (React + Vite).

## Run locally
npm install
npm run dev

## Edit content
All texts, projects and links are at the top of `src/App.jsx` (the `projects` list).
Optional e-mail and LinkedIn: fill in `CONTACT_EMAIL` and `LINKEDIN`.
Screenshots live in `public/img/`.

## dayplanner (`/dayplanner/`)
The day planner runs on this site at `/dayplanner/`. `public/dayplanner/` is the static build of the
[day-planner](https://github.com/ahmedinsamir43-lab/day-planner) repository, not source code: do not edit it here.
To update it, build the planner for this folder and replace the copy:

    cd ../day-planner
    NEXT_PUBLIC_BASE_PATH=/dayplanner npm run build
    rm -rf ../portfolio/public/dayplanner
    cp -r out ../portfolio/public/dayplanner

## Deployment
Imported into Vercel from GitHub (framework preset: Vite). Every push to `main` deploys automatically.
