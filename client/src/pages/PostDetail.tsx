import { useParams, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { ArrowLeft, MapPin, Calendar } from "lucide-react";
import { Streamdown } from "streamdown";

export default function PostDetail() {
  const params = useParams();
  const slug = params.slug as string;

  const { data: post, isLoading } = trpc.posts.getBySlug.useQuery({ slug });
  const { data: photos } = trpc.posts.getPhotos.useQuery(
    { postId: post?.id || 0 },
    { enabled: !!post?.id }
  );
  const { data: destination } = trpc.destinations.getById.useQuery(
    { id: post?.destinationId || 0 },
    { enabled: !!post?.destinationId }
  );

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">加载中...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <p className="text-lg text-muted-foreground mb-4">文章未找到</p>
        <Link href="/posts">
          <Button variant="outline">返回文章列表</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Back button */}
      <div className="container py-4">
        <Link href="/posts">
          <Button variant="ghost" className="text-primary">
            <ArrowLeft className="mr-2 w-4 h-4" />
            返回文章列表
          </Button>
        </Link>
      </div>

      {/* Featured image */}
      {post.featuredImage && (
        <div className="w-full h-96 md:h-[500px] overflow-hidden">
          <img
            src={post.featuredImage}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Article content */}
      <article className="container py-12 md:py-16">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-2 mb-4">
              {post.travelType && (
                <span className="badge badge-accent">{post.travelType}</span>
              )}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-primary">
              {post.title}
            </h1>
            <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
              {post.publishedAt && (
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {new Date(post.publishedAt).toLocaleDateString("zh-CN", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </div>
              )}
              {destination && (
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  {destination.name}, {destination.country}
                </div>
              )}
            </div>
          </div>

          {/* Article content */}
          <div className="prose prose-lg max-w-none mb-12">
            <Streamdown>{post.content}</Streamdown>
          </div>

          {/* Photo gallery */}
          {photos && photos.length > 0 && (
            <div className="mb-12">
              <h2 className="text-3xl font-bold mb-6 text-primary">照片画廊</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {photos.map((photo: any) => (
                  <div key={photo.id} className="overflow-hidden rounded-lg">
                    <img
                      src={photo.url}
                      alt={photo.caption || "Gallery photo"}
                      className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
                    />
                    {photo.caption && (
                      <p className="text-sm text-muted-foreground p-3 bg-muted">
                        {photo.caption}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Destination info */}
          {destination && (
            <Card className="bg-secondary/10 border-0">
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-4 text-primary">
                  {destination.name}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {destination.country}
                </p>
                {destination.description && (
                  <p className="text-foreground">{destination.description}</p>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </article>

      {/* Related posts section */}
      <section className="bg-secondary/10 py-12 md:py-16">
        <div className="container">
          <h2 className="text-3xl font-bold mb-8 text-primary">相关文章</h2>
          <p className="text-muted-foreground">
            更多精彩故事敬请期待...
          </p>
        </div>
      </section>
    </div>
  );
}
