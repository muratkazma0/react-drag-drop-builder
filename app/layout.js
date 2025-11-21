import BuilderProvider from "@/context/BuilderContext";
import "./globals.css";

export const metadata = {
  title: "Drag & Drop Builder",
  descripton: "React Case Study"
};

export default function RootLayut({ children }) {
  return(
    <html lang="en">
      <body>
        <BuilderProvider>
          {children}
        </BuilderProvider>
      </body>
    </html>
  );
}
