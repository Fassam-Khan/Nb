import connectDB from "@/lib/mongodb";


export async function POST(req, res) {
    try {
        await connectDB()
        
    } catch (error) {
        
    }
    
}