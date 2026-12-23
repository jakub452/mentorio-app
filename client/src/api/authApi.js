export const login = async (email, password) => {
    const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    })
    const data = await res.json().catch(() => ({}))
    if(!res.ok) throw new Error(data.error || 'Wystąpił błąd podczas logowania')
    return data.user
}

export const register = async (email, name, password, role) => {
    const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name, password, role })
    })
    const data = await res.json().catch(() => ({}))
    if(!res.ok) throw new Error(data.error || "Wystąpił błąd podczas rejestracji")
}