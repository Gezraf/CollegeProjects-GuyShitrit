import { CartProvider } from "./Cart.jsx"
import { DummyJsonProvider } from "./DummyJson.jsx"
import { ProfileProvider } from "./Profile.jsx"
import { ThemeProvider } from "./ThemeProvider.jsx"
export default function AllProviders({children}){
    return(<>
        <ThemeProvider>
            <DummyJsonProvider>
                    <CartProvider>
                        <ProfileProvider>

                            {children}
                        </ProfileProvider>
                    </CartProvider>
                </DummyJsonProvider>
        </ThemeProvider>
    </>)
}