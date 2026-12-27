# Akshima Chandel — Product Management Portfolio

This is a ready-to-upload static portfolio package. It includes your profile photo, resume, five project case studies, and a Pages CMS configuration for visual editing.

## Upload the website

1. Create a GitHub repository (for a personal site, `akshima-chandel.github.io` is a good repository name).
2. Upload **all files and folders in this ZIP** to the repository root. Do not upload the ZIP file itself.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/(root)`, then Save.
5. Wait for GitHub Pages to publish the website.

## Enable no-code visual editing with Pages CMS

1. Open [Pages CMS](https://app.pagescms.org/) and sign in using GitHub.
2. Install/authorize the Pages CMS GitHub App for the account that owns your repository.
3. Choose the repository you just created.
4. Pages CMS reads the included `.pages.yml` configuration automatically.
5. Open **Portfolio profile & settings** to visually edit your name, headline, phone, email, LinkedIn, GitHub, profile photo, introduction, About section, skills and certifications.
6. Open **Product projects** to edit each project title, description, category, disclosure and case-study link.
7. Save your changes in Pages CMS. Each save is committed to GitHub; GitHub Pages republishes the site after the commit.

Pages CMS edits the JSON content files and uploaded media in your GitHub repository. It does not change the site design or require a separate database. The included `.pages.yml` config describes the editable fields; the site reads those files through `content-loader.js`.

## Replace your resume

Replace `assets/resume.pdf` with your latest PDF, keeping the same filename. The resume links will continue to work.

## Replace your photograph

Use **Portfolio profile & settings → Profile photograph** in Pages CMS. The uploaded image is stored under `assets/profile-photo/`. The site uses that image in the homepage profile area.

## Project case-study files

The five project cards link to files in `assets/`:
- ICICI Bank — Intelligent Document Triage
- Zomato — Voice of Customer
- Myntra — Funnel & Revenue Drop-off Audit
- Group Expense Splitter
- Croma — Competitive Pricing & Availability Intelligence

If you replace a project file, keep its existing filename or update the matching `link` field in Pages CMS.

## Notes

- Hosting can be free with a public GitHub repository and GitHub Pages.
- Pages CMS has a free hosted option; some collaboration/advanced features may be paid.
- The website is static: no backend, database, or paid hosting is required.
- Keep the `.pages.yml` file at the repository root.
