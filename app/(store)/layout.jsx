import ReduxProvider from "../redux/Provider";

export default function FrontLayout({ children }) {

    return (
        <html lang="en">
            <body>
                <ReduxProvider>
                    {children}
                </ReduxProvider>
            </body>
        </html>
    );
}