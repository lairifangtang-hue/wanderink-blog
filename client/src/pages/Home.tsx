import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MapPin, Compass, Camera, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { toast } from "sonner";

export default function Home() {
  const { user } = useAuth();
  const [email, setEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);
  
  const { data: posts } = trpc.posts.list.useQuery({ limit: 6, offset: 0 });
  const { data: destinations } = trpc.destinations.list.useQuery();
  const subscribeMutation = trpc.subscription.subscribe.useMutation();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsSubscribing(true);
    try {
      await subscribeMutation.mutateAsync({ email });
      toast.success("订阅成功！感谢您的关注。");
      setEmail("");
    } catch (error) {
      toast.error("订阅失败，请重试。");
    } finally {
      setIsSubscribing(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="hero-section bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/10">
        <div className="hero-overlay"></div>
        <div className="hero-content max-w-3xl mx-auto px-4">
          <div className="mb-4 flex items-center justify-center gap-2 text-accent">
            <Compass className="w-5 h-5" />
            <span className="text-sm font-semibold tracking-widest uppercase">探索世界</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white drop-shadow-lg">
            WanderInk
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 drop-shadow-md max-w-2xl mx-auto">
            分享来自世界各地的旅行故事、冒险指南和摄影作品
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/posts">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                浏览所有故事
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/map">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <MapPin className="mr-2 w-4 h-4" />
                查看世界地图
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Posts Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">精选故事</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              探索我们最受欢迎的旅行故事和冒险经历
            </p>
          </div>

          {posts && posts.length > 0 ? (
            <div className="post-grid">
              {posts.slice(0, 3).map((post: any) => (
                <Link key={post.id} href={`/posts/${post.slug}`}>
                  <Card className="post-card cursor-pointer h-full">
                    {post.featuredImage && (
                      <div className="overflow-hidden">
                        <img
                          src={post.featuredImage}
                          alt={post.title}
                          className="post-card-image"
                        />
                      </div>
                    )}
                    <CardContent className="post-card-content">
                      {post.travelType && (
                        <span className="badge mb-3 block w-fit">{post.travelType}</span>
                      )}
                      <h3 className="post-card-title">{post.title}</h3>
                      <p className="post-card-excerpt line-clamp-2">{post.excerpt}</p>
                      <Button variant="ghost" size="sm" className="text-accent hover:text-accent/80 p-0">
                        阅读更多 <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">暂无发布的文章</p>
            </div>
          )}

          <div className="text-center mt-12">
            <Link href="/posts">
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/5">
                查看所有文章
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section className="py-16 md:py-24 bg-secondary/10">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">热门目的地</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              发现我们已经探索过的令人惊叹的地方
            </p>
          </div>

          {destinations && destinations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {destinations.slice(0, 4).map((destination) => (
                <Card key={destination.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  {destination.coverImage && (
                    <div className="h-48 overflow-hidden">
                      <img
                        src={destination.coverImage}
                        alt={destination.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <CardContent className="p-4">
                    <h3 className="font-bold text-lg mb-1">{destination.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{destination.country}</p>
                    {destination.description && (
                      <p className="text-sm line-clamp-2 mb-3">{destination.description}</p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">暂无目的地</p>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">为什么选择 WanderInk</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-none bg-transparent">
              <div className="text-center">
                <Camera className="w-12 h-12 mx-auto mb-4 text-accent" />
                <h3 className="font-bold text-lg mb-2">精美摄影</h3>
                <p className="text-muted-foreground text-sm">
                  高质量的旅行摄影作品，捕捉每个目的地的独特魅力
                </p>
              </div>
            </Card>

            <Card className="border-0 shadow-none bg-transparent">
              <div className="text-center">
                <MapPin className="w-12 h-12 mx-auto mb-4 text-accent" />
                <h3 className="font-bold text-lg mb-2">互动地图</h3>
                <p className="text-muted-foreground text-sm">
                  探索我们已访问的所有地点，查看详细的旅行故事和建议
                </p>
              </div>
            </Card>

            <Card className="border-0 shadow-none bg-transparent">
              <div className="text-center">
                <Compass className="w-12 h-12 mx-auto mb-4 text-accent" />
                <h3 className="font-bold text-lg mb-2">旅行指南</h3>
                <p className="text-muted-foreground text-sm">
                  获取实用的旅行建议、提示和资源，帮助您规划完美的旅程
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="container max-w-2xl">
          <div className="text-center mb-8">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">订阅我们的通讯</h2>
            <p className="text-lg text-muted-foreground">
              获取最新的旅行故事、目的地指南和冒险提示
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
            <Input
              type="email"
              placeholder="输入您的邮箱地址"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1"
              required
            />
            <Button
              type="submit"
              className="bg-accent hover:bg-accent/90 text-accent-foreground px-8"
              disabled={isSubscribing}
            >
              {isSubscribing ? "订阅中..." : "订阅"}
            </Button>
          </form>
          <p className="text-sm text-muted-foreground text-center mt-4">
            我们尊重您的隐私。随时可以取消订阅。
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">WanderInk</h3>
              <p className="text-sm opacity-75">
                分享旅行故事，探索世界，记录冒险时刻。
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">快速链接</h4>
              <ul className="space-y-2 text-sm opacity-75">
                <li><Link href="/posts">所有故事</Link></li>
                <li><Link href="/map">世界地图</Link></li>
                <li><Link href="/">首页</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">资源</h4>
              <ul className="space-y-2 text-sm opacity-75">
                <li><a href="#" className="hover:opacity-100">旅行建议</a></li>
                <li><a href="#" className="hover:opacity-100">摄影技巧</a></li>
                <li><a href="#" className="hover:opacity-100">联系我们</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">关注我们</h4>
              <ul className="space-y-2 text-sm opacity-75">
                <li><a href="#" className="hover:opacity-100">Instagram</a></li>
                <li><a href="#" className="hover:opacity-100">Facebook</a></li>
                <li><a href="#" className="hover:opacity-100">Twitter</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-background/20 pt-8 text-center text-sm opacity-75">
            <p>&copy; 2024 WanderInk. 保留所有权利。</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
