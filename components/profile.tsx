import Image from "next/image";
import { Icons } from "./icons";
import { Button } from "./ui/button";
import { Skeleton } from "./ui/skeleton";
import { siteConfig } from "@/lib/site.config";
import { getGithubProfile } from "@/lib/github";
import { IconArrowUpRight } from "@tabler/icons-react";
import { GitHubSocialAccountProvider } from "@/lib/types";

const { avatar, name, username } = siteConfig;

const Profile = async () => {
  const res = await getGithubProfile();

  // return some error component
  if (res.error !== null) return;

  const { login, avatarUrl, name: githubName, url } = res.data.viewer;

  return (
    <>
      <div className="shrink-0 rounded-full border-2 border-dashed size-18 overflow-hidden">
        <Image
          src={avatar ?? avatarUrl}
          width={200}
          height={200}
          alt="profile image"
        />
      </div>
      <div className="">
        <h1 className="text-xl/relaxed font-bold">{name ?? githubName}</h1>
        <a
          href={url}
          target="_blank"
          className="text-muted-foreground leading-relaxed gap-1 font-medium inline-flex items-center relative pr-1 group/link hover:text-primary transition-colors"
        >
          @{username ?? login}
          <IconArrowUpRight className="size-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
        </a>
      </div>
    </>
  );
};

const ProfileFallback = () => {
  return (
    <>
      <Skeleton className="size-18 shrink-0 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="w-52 h-5" />
        <Skeleton className="w-64 h-4" />
      </div>
    </>
  );
};

const SocialAccount = async () => {
  const res = await getGithubProfile();

  if (res.error !== null) return;

  return res.data.viewer.socialAccounts.nodes.map((account) => {
    const key = account.provider.toLowerCase() as GitHubSocialAccountProvider;
    const Icon = Icons[key];

    return (
      <Button
        key={account.provider}
        size="icon-sm"
        variant="secondary"
        nativeButton={false}
        render={
          <a key={account.provider} href={account.url}>
            <Icon className="size-4" />
          </a>
        }
      />
    );
  });
};

export { Profile, ProfileFallback, SocialAccount };
