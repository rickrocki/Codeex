.class public final Len1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lix2;


# instance fields
.field public final a:Ljava/util/concurrent/ExecutorService;

.field public final b:Ltl0;

.field public final c:Landroid/content/ContentResolver;


# direct methods
.method public constructor <init>(Ljava/util/concurrent/ExecutorService;Ltl0;Landroid/content/ContentResolver;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Len1;->a:Ljava/util/concurrent/ExecutorService;

    .line 5
    .line 6
    iput-object p2, p0, Len1;->b:Ltl0;

    .line 7
    .line 8
    iput-object p3, p0, Len1;->c:Landroid/content/ContentResolver;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final a(Ly50;Li62;)V
    .locals 7

    .line 1
    move-object v0, p2

    .line 2
    check-cast v0, Lth;

    .line 3
    .line 4
    iget-object v4, v0, Lth;->c:Lxf1;

    .line 5
    .line 6
    move-object v0, p2

    .line 7
    check-cast v0, Lth;

    .line 8
    .line 9
    iget-object v6, v0, Lth;->a:Lld1;

    .line 10
    .line 11
    const-string v1, "local"

    .line 12
    .line 13
    const-string v2, "exif"

    .line 14
    .line 15
    invoke-virtual {v0, v1, v2}, Lth;->j(Ljava/lang/String;Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    new-instance v1, Ldn1;

    .line 19
    .line 20
    move-object v2, p0

    .line 21
    move-object v3, p1

    .line 22
    move-object v5, p2

    .line 23
    invoke-direct/range {v1 .. v6}, Ldn1;-><init>(Len1;Ly50;Lxf1;Li62;Lld1;)V

    .line 24
    .line 25
    .line 26
    new-instance p0, Lbb0;

    .line 27
    .line 28
    const/4 p1, 0x2

    .line 29
    invoke-direct {p0, v1, p1}, Lbb0;-><init>(Ljava/lang/Object;B)V

    .line 30
    .line 31
    .line 32
    invoke-virtual {v0, p0}, Lth;->a(Luh;)V

    .line 33
    .line 34
    .line 35
    iget-object p0, v2, Len1;->a:Ljava/util/concurrent/ExecutorService;

    .line 36
    .line 37
    invoke-interface {p0, v1}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 38
    .line 39
    .line 40
    return-void
.end method

.method public final b(Lce2;)Z
    .locals 0

    .line 1
    const/16 p0, 0x200

    .line 2
    .line 3
    invoke-static {p0, p0, p1}, Lqy3;->b(IILce2;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method
