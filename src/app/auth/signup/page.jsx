"use client"

import { signUp } from "@/library/auth-client";
import { Check } from "@gravity-ui/icons";
import { Button, Description, FieldError, Form, Input, Label, TextField } from "@heroui/react";


const SignupPage = () => {
    // ১. হ্যান্ডলার ফাংশনটি কম্পোনেন্টের ভেতরে থাকবে
    const onSubmit =async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const userData=Object.fromEntries(formData.entries())
        const { data, error } = await signUp.email({
    name: userData.name, // required
    email: userData.email, // required
    password: userData.password, // required
    
  
});
console.log(data,error)

       
    };

    // ২. রিটার্ন স্টেটমেন্টটি অবশ্যই হ্যান্ডলারের বাইরে থাকতে হবে
    return (
        <div className="p-10 mx-auto">
            <h1 className="text-2xl font-bold mb-5">Please Sign Up</h1>
            <div>
                <Form className="flex w-96 flex-col gap-4" onSubmit={onSubmit}>
                    <TextField
                        isRequired
                        name="name"
                        type="name"
                       
                    >
                        <Label>Name</Label>
                        <Input placeholder="John Marston" />
                        <FieldError />
                    </TextField>
                    <TextField
                        isRequired
                        name="email"
                        type="email"
                        validate={(value) => {
                            if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                                return "Please enter a valid email address";
                            }
                            return null;
                        }}
                    >
                        <Label>Email</Label>
                        <Input placeholder="john@example.com" />
                        <FieldError />
                    </TextField>

                    <TextField
                        isRequired
                        minLength={8}
                        name="password"
                        type="password"
                        validate={(value) => {
                            if (value.length < 8) {
                                return "Password must be at least 8 characters";
                            }
                            if (!/[A-Z]/.test(value)) {
                                return "Password must contain at least one uppercase letter";
                            }
                            if (!/[0-9]/.test(value)) {
                                return "Password must contain at least one number";
                            }
                            return null;
                        }}
                    >
                        <Label>Password</Label>
                        <Input placeholder="Enter your password" />
                        <Description>Must be at least 8 characters with 1 uppercase and 1 number</Description>
                        <FieldError />
                    </TextField>

                    <div className="flex gap-2">
                        <Button color="primary" type="submit">
                            <Check />
                            Submit
                        </Button>
                        <Button type="reset" variant="flat">
                            Reset
                        </Button>
                    </div>
                </Form>
            </div>
        </div>
    );
};

export default SignupPage;