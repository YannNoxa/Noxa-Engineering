import { compileMDX } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";

import { mdxComponents } from "@/components/mdx/mdx-components";

type MdxContentProps = {
    source: string;
};

export async function MdxContent({ source }: MdxContentProps) {
    const { content } = await compileMDX({
        source,
        components: mdxComponents,
        options: {
            parseFrontmatter: false,
            mdxOptions: {
                rehypePlugins: [rehypeSlug],
            },
        },
    });

    return <div>{content}</div>;
}