import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaShoppingCart } from 'react-icons/fa';

import EmailItem from "../components/emailItem";
import ChipItem from "../components/chipItem";
import EmailForm from "../components/emailForm";

export default function Home() {
    const [form, setForm] = useState({ email: "" });
    const [emails, setEmails] = useState([]);
    const [isEmailValid, setIsEmailValid] = useState(false);
    const [isMoreThanThree, setIsMoreThanThree] = useState(false);
    const [fetchEmails, setFetchEmails] = useState([]);
    const [isDomainValid, setIsDomainValid] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsEmailValid(form.email.includes("@"));
        }, 300);

        return () => clearTimeout(timer);
    }, [form.email]);

    useEffect(() => {
        if (emails.length > 2) {
            setIsMoreThanThree(true);
        } else {
            setIsMoreThanThree(false);
        }
    }, [form.email]);

    const handleAddEmail = () => {
        if (isEmailValid && form.email.trim() !== "") {
            setEmails((prev) => [...prev, form.email]);
            setForm({ email: "" });
            setIsEmailValid(false);
        }
    };

    const sendEmails = async () => {
        try {
            const res = await axios.post("http://localhost:5000/api/mails", { emails });
            getEmails();
        } catch (err) {
            console.error(err);
            setIsDomainValid(false);
        }
    };

    const getEmails = async () => {
        axios.get("http://localhost:5000/api/mails")
            .then(res => setFetchEmails(res.data))
            .catch(err => console.error(err));
    };

    const clearEmails = async () => {
        try {
            const res = await axios.delete("http://localhost:5000/api/mails");
            console.log(res.data);
            getEmails();
        } catch (err) {
            console.error("Failed to clear emails:", err);
        }
    };

    const sortedEmails = [...fetchEmails].sort((a, b) => b.repeats - a.repeats);
    const rankedEmails = sortedEmails.map((item, index) => ({
        ...item,
        number: index + 1
    }));

    return (
        <div style={{ margin: '40px' }}>
            <h2>Add Emails to Database</h2>
            <div style={{ display: 'flex', flexDirection: 'row', gap: '10px' }}>
                <input
                    placeholder="Email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    style={{ padding: '8px', width: '60%', borderRadius: '4px' }}
                />
                <button style={{ padding: '8px', width: '20%', cursor: 'pointer', borderRadius: '4px', }}
                    onClick={handleAddEmail}
                    disabled={!isEmailValid}>
                    Add Email →
                </button>
            </div>
            {emails.length > 0 && (
                <div
                    style={{
                        paddingTop: '20px',
                        display: 'flex',
                        gap: '6px',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        maxWidth: '100%',
                    }}
                >
                    {emails.map((email, index) => (
                        <ChipItem key={index} email={email} />
                    ))}
                </div>
            )}
            <div style={{ marginTop: '20px' }}>
                <button
                    onClick={sendEmails}
                    disabled={!isMoreThanThree}
                    style={{
                        padding: '10px',
                        width: '20%',
                        backgroundColor: 'gray',
                        color: 'white',
                        border: 'none',
                        cursor: 'pointer',
                        borderRadius: '4px',
                    }}
                >
                    <FaShoppingCart size={16} color="white" /> {!isMoreThanThree ? "Enter more than 2 emails" : "Send Emails"}
                </button>
            </div>
            {!isDomainValid && (
                <h3>Some emails contain forbidden domains</h3>
            )}
            {rankedEmails.length > 0 && (
                <div style={{ marginTop: '60px' }}>
                    <h2>Most Freuently Send Emails</h2>
                    <div style={{ marginTop: '20px' }}>
                        <EmailForm />
                        {rankedEmails.map((email, index) => (
                            <EmailItem key={index} email={email} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}