function sendEmail(subject) {
    if (subject) {
        const email = "theeventurecompany@gmail.com";
        window.location.href = `mailto:${email}?subject=${subject}`;
    }
}