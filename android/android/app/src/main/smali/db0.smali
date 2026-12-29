.class public final Ldb0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lh62;


# instance fields
.field public final a:Ll01;

.field public final b:Ljava/util/concurrent/ExecutorService;

.field public final c:Lxb0;

.field public final d:La93;

.field public final e:Lhh0;

.field public final f:Z

.field public final g:Lh62;

.field public final h:La93;


# direct methods
.method public constructor <init>(Ll01;Ljava/util/concurrent/ExecutorService;Lxb0;La93;Lhh0;ZLh62;La93;)V
    .locals 0

    .line 1
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Ldb0;->a:Ll01;

    .line 11
    .line 12
    iput-object p2, p0, Ldb0;->b:Ljava/util/concurrent/ExecutorService;

    .line 13
    .line 14
    iput-object p3, p0, Ldb0;->c:Lxb0;

    .line 15
    .line 16
    iput-object p4, p0, Ldb0;->d:La93;

    .line 17
    .line 18
    iput-object p5, p0, Ldb0;->e:Lhh0;

    .line 19
    .line 20
    iput-boolean p6, p0, Ldb0;->f:Z

    .line 21
    .line 22
    iput-object p7, p0, Ldb0;->g:Lh62;

    .line 23
    .line 24
    iput-object p8, p0, Ldb0;->h:La93;

    .line 25
    .line 26
    return-void
.end method


# virtual methods
.method public final a(Ly50;Li62;)V
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-static {}, Lqy0;->c()V

    .line 8
    .line 9
    .line 10
    move-object v0, p2

    .line 11
    check-cast v0, Lth;

    .line 12
    .line 13
    iget-object v0, v0, Lth;->a:Lld1;

    .line 14
    .line 15
    invoke-virtual {v0}, Lld1;->getSourceUri()Landroid/net/Uri;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    invoke-static {v1}, Li23;->d(Landroid/net/Uri;)Z

    .line 20
    .line 21
    .line 22
    move-result v1

    .line 23
    if-nez v1, :cond_0

    .line 24
    .line 25
    invoke-virtual {v0}, Lld1;->getSourceUri()Landroid/net/Uri;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    invoke-static {v0}, Lmd1;->c(Landroid/net/Uri;)Z

    .line 30
    .line 31
    .line 32
    move-result v0

    .line 33
    if-nez v0, :cond_0

    .line 34
    .line 35
    new-instance v0, Lza0;

    .line 36
    .line 37
    invoke-direct {v0, p0, p1, p2}, Lcb0;-><init>(Ldb0;Ly50;Li62;)V

    .line 38
    .line 39
    .line 40
    move-object v2, p0

    .line 41
    move-object v4, p2

    .line 42
    goto :goto_0

    .line 43
    :cond_0
    new-instance v5, Lu62;

    .line 44
    .line 45
    iget-object v0, p0, Ldb0;->a:Ll01;

    .line 46
    .line 47
    invoke-direct {v5, v0}, Lu62;-><init>(Ll01;)V

    .line 48
    .line 49
    .line 50
    new-instance v1, Lab0;

    .line 51
    .line 52
    iget-object v6, p0, Ldb0;->d:La93;

    .line 53
    .line 54
    move-object v2, p0

    .line 55
    move-object v3, p1

    .line 56
    move-object v4, p2

    .line 57
    invoke-direct/range {v1 .. v6}, Lab0;-><init>(Ldb0;Ly50;Li62;Lu62;La93;)V

    .line 58
    .line 59
    .line 60
    move-object v0, v1

    .line 61
    :goto_0
    iget-object p0, v2, Ldb0;->g:Lh62;

    .line 62
    .line 63
    invoke-interface {p0, v0, v4}, Lh62;->a(Ly50;Li62;)V

    .line 64
    .line 65
    .line 66
    return-void
.end method
