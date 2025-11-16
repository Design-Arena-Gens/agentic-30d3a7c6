export const metadata = {
  title: 'Ahmedabad Health Routine & Diet Plan',
  description: 'Complete health routine and diet plan tailored for Ahmedabad lifestyle',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
