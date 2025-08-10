import React from "react"

const languages = [
  { code: "en", label: "English (US)" },
  { code: "fil", label: "Filipino" },
  { code: "es", label: "Español" },
  { code: "fr", label: "Français" },
  { code: "de", label: "Deutsch" },
  { code: "ja", label: "日本語" },
  { code: "zh-Hans", label: "中文(简体)" },
]

const footerLinks: Array<{ label: string; href: string }> = [
  { label: "Sign Up", href: "/auth/register" },
  { label: "Log In", href: "/auth/login" },
  { label: "Messenger", href: "#" },
  { label: "Facebook Lite", href: "#" },
  { label: "Video", href: "#" },
  { label: "Meta Pay", href: "#" },
  { label: "Meta Store", href: "#" },
  { label: "Meta Quest", href: "#" },
  { label: "Ray-Ban Meta", href: "#" },
  { label: "Meta AI", href: "#" },
  { label: "Meta AI more content", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "Threads", href: "#" },
  { label: "Voting Information Center", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Privacy Center", href: "#" },
  { label: "About", href: "#" },
  { label: "Create ad", href: "#" },
  { label: "Create Page", href: "#" },
  { label: "Developers", href: "#" },
  { label: "Careers", href: "#" },
  { label: "Cookies", href: "#" },
  { label: "Ad choices", href: "#" },
  { label: "Terms", href: "#" },
  { label: "Help", href: "#" },
  { label: "Contact Uploading & Non-Users", href: "#" },
  { label: "Settings", href: "#" },
  { label: "Activity log", href: "#" },
]

export default function PublicFooter() {
  return (
    <footer className="border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <label htmlFor="language" className="sr-only">
            Language
          </label>
          <select
            id="language"
            className="dark:bg-input/30 border-input text-sm rounded-md border bg-transparent px-3 py-2 outline-none"
            defaultValue="en"
            aria-label="Select language"
          >
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.label}
              </option>
            ))}
          </select>
        </div>

        <nav aria-label="Footer links" className="text-xs text-muted-foreground">
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="hover:underline underline-offset-4"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-6 text-xs text-muted-foreground">
          <span>Meta © {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  )
}


