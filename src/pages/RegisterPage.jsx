import React, {useState} from "react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"


export default function CardDemo() {
    const [form, setForm] = useState({ name:'', email:'', password:'' });

  async function handleSubmit(e){
    e.preventDefault();
    await fetch('http://localhost:4000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(form)
    });
    
    alert('Registered! Now log in.');
  }
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Join With Creating an Account</CardTitle>
        <CardDescription>
          You have account already
        </CardDescription>
        <CardAction>
          <Button variant="./loginPage">Log In</Button>
        </CardAction>
      </CardHeader>
        <form onSubmit={handleSubmit}>
      <CardContent>
            
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="email">Name</Label>
              <Input
                id="name"
                type="name"
                placeholder="Son of the Father"
                value={form.name} 
                onChange={e=>setForm({...form, name:e.target.value})}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                value={form.email} 
                onChange={e=>setForm({...form, email:e.target.value})}
                required
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
              </div>
              <Input id="password" type="password" value={form.password} 
              onChange={e=>setForm({...form, password:e.target.value})} required />
            </div>
          </div>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button type="submit" className="w-full">
          Register
        </Button>
        <Button variant="outline" className="w-full">
          Register with Google
        </Button>
      </CardFooter>
        </form>
    </Card>
  )
}
