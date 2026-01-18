import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { ArrowRight, Search } from "lucide-react";

const TRAVEL_TYPES = [
  { value: "all", label: "所有类型" },
  { value: "adventure", label: "冒险" },
  { value: "cultural", label: "文化" },
  { value: "beach", label: "海滩" },
  { value: "mountain", label: "山区" },
  { value: "city", label: "城市" },
];

export default function Posts() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [currentPage, setCurrentPage] = useState(0);
  const postsPerPage = 12;

  const { data: allPosts } = trpc.posts.list.useQuery({ limit: 100, offset: 0 });
  const { data: destinations } = trpc.destinations.list.useQuery();

  const filteredPosts = useMemo(() => {
    if (!allPosts) return [];

    return allPosts.filter((post: any) => {
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = selectedType === "all" || post.travelType === selectedType;
      return matchesSearch && matchesType;
    });
  }, [allPosts, searchQuery, selectedType]);

  const paginatedPosts = useMemo(() => {
    const start = currentPage * postsPerPage;
    return filteredPosts.slice(start, start + postsPerPage);
  }, [filteredPosts, currentPage]);

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 py-12">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-primary">旅行故事</h1>
          <p className="text-lg text-muted-foreground">
            探索我们的所有旅行故事和冒险经历
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="container py-8">
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              type="text"
              placeholder="搜索故事..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(0);
              }}
              className="pl-10"
            />
          </div>
          <Select value={selectedType} onValueChange={(value) => {
            setSelectedType(value);
            setCurrentPage(0);
          }}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="选择类型" />
            </SelectTrigger>
            <SelectContent>
              {TRAVEL_TYPES.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Results count */}
        <p className="text-sm text-muted-foreground mb-6">
          找到 {filteredPosts.length} 篇文章
        </p>

        {/* Posts Grid */}
        {paginatedPosts.length > 0 ? (
          <>
            <div className="post-grid mb-12">
              {paginatedPosts.map((post: any) => (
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
                      <div className="flex items-center justify-between mb-2">
                        {post.travelType && (
                          <span className="badge text-xs">{post.travelType}</span>
                        )}
                        {post.publishedAt && (
                          <span className="text-xs text-muted-foreground">
                            {new Date(post.publishedAt).toLocaleDateString("zh-CN")}
                          </span>
                        )}
                      </div>
                      <h3 className="post-card-title">{post.title}</h3>
                      <p className="post-card-excerpt line-clamp-2">{post.excerpt}</p>
                      <Button variant="ghost" size="sm" className="text-accent hover:text-accent/80 p-0 mt-2">
                        阅读更多 <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mb-12">
                <Button
                  variant="outline"
                  disabled={currentPage === 0}
                  onClick={() => setCurrentPage(currentPage - 1)}
                >
                  上一页
                </Button>
                {Array.from({ length: totalPages }, (_, i) => (
                  <Button
                    key={i}
                    variant={currentPage === i ? "default" : "outline"}
                    onClick={() => setCurrentPage(i)}
                    className={currentPage === i ? "bg-primary" : ""}
                  >
                    {i + 1}
                  </Button>
                ))}
                <Button
                  variant="outline"
                  disabled={currentPage === totalPages - 1}
                  onClick={() => setCurrentPage(currentPage + 1)}
                >
                  下一页
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16">
            <p className="text-lg text-muted-foreground mb-4">没有找到匹配的文章</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setSelectedType("all");
                setCurrentPage(0);
              }}
            >
              清除筛选
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
