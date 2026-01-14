import { highlight } from "sugar-high";
import { MDXRemote, MDXRemoteProps } from "next-mdx-remote/rsc";

function code({ children, ...props }: React.ComponentProps<"code">) {
  const code = highlight(children as string);

  return <code {...props} dangerouslySetInnerHTML={{ __html: code }} />;
}

const components = {
  code,
};

export function MDX(props: MDXRemoteProps) {
  return (
    <MDXRemote
      {...props}
      components={{ ...components, ...(props.components || {}) }}
    />
  );
}
