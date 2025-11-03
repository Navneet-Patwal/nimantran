import { blogs } from "@/data/blogs";
import { notFound } from "next/navigation";



export default async function Blog(
    { params }: { params : Promise<{ slug: string }> }
){

    const { slug } =  await params;
    const blog = blogs.find((b) => b.slug === slug);
    return <div>{blog?.title}</div>;

}