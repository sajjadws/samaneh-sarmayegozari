import "/public/css/miz.min.css";
import "/public/css/style.min.css";


export default function HomeLayout({ children }) {

    return (
        <html dir="rtl">
            <body className="font-primary">
                {children}
            </body>
        </html>
    );
}