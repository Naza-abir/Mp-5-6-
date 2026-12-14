import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/context/auth-context'

const FEATURES = [
  { title: 'Institutional access', text: 'Only verified ac.bd email addresses can enter the workspace.' },
  { title: 'Personal notes', text: 'Add, edit and remove notes for classes, labs and deadlines.' },
  { title: 'Private by design', text: 'Each note is linked to your account and visible only to you.' },
]

export default function Home() {
  const { isAllowed } = useAuth()

  return (
    <>
      <section className="py-8 text-center sm:py-16">
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">Your campus notes, in one place</h1>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Campus Workspace is a simple private space for university students to keep personal notes,
          using their institutional email.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          {isAllowed ? (
            <Button asChild size="lg">
              <Link to="/dashboard">Open my workspace</Link>
            </Button>
          ) : (
            <>
              <Button asChild size="lg">
                <Link to="/login">Sign in</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/register">Create an account</Link>
              </Button>
            </>
          )}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {FEATURES.map((feature) => (
          <Card key={feature.title}>
            <CardHeader>
              <CardTitle>{feature.title}</CardTitle>
              <CardDescription>{feature.text}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>
    </>
  )
}
