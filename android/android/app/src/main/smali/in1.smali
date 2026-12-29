.class public final Lin1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lh62;


# instance fields
.field public final a:Ljava/util/concurrent/ExecutorService;

.field public final b:Landroid/content/ContentResolver;

.field public final c:Ljava/lang/Boolean;

.field public final d:Ljava/lang/Boolean;


# direct methods
.method public constructor <init>(Ljava/util/concurrent/ExecutorService;Landroid/content/ContentResolver;Ljava/lang/Boolean;Ljava/lang/Boolean;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lin1;->a:Ljava/util/concurrent/ExecutorService;

    .line 5
    .line 6
    iput-object p2, p0, Lin1;->b:Landroid/content/ContentResolver;

    .line 7
    .line 8
    iput-object p3, p0, Lin1;->c:Ljava/lang/Boolean;

    .line 9
    .line 10
    iput-object p4, p0, Lin1;->d:Ljava/lang/Boolean;

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final a(Ly50;Li62;)V
    .locals 10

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
    iget-object v8, v0, Lth;->a:Lld1;

    .line 10
    .line 11
    const-string v1, "local"

    .line 12
    .line 13
    const-string v2, "thumbnail_bitmap"

    .line 14
    .line 15
    invoke-virtual {v0, v1, v2}, Lth;->j(Ljava/lang/String;Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    new-instance v9, Landroid/os/CancellationSignal;

    .line 19
    .line 20
    invoke-direct {v9}, Landroid/os/CancellationSignal;-><init>()V

    .line 21
    .line 22
    .line 23
    new-instance v1, Lhn1;

    .line 24
    .line 25
    move-object v6, v4

    .line 26
    move-object v7, p2

    .line 27
    move-object v2, p0

    .line 28
    move-object v3, p1

    .line 29
    move-object v5, p2

    .line 30
    invoke-direct/range {v1 .. v9}, Lhn1;-><init>(Lin1;Ly50;Lxf1;Li62;Lxf1;Li62;Lld1;Landroid/os/CancellationSignal;)V

    .line 31
    .line 32
    .line 33
    new-instance p0, Lbb0;

    .line 34
    .line 35
    const/4 p1, 0x4

    .line 36
    invoke-direct {p0, v1, p1}, Lbb0;-><init>(Ljava/lang/Object;B)V

    .line 37
    .line 38
    .line 39
    invoke-virtual {v0, p0}, Lth;->a(Luh;)V

    .line 40
    .line 41
    .line 42
    iget-object p0, v2, Lin1;->a:Ljava/util/concurrent/ExecutorService;

    .line 43
    .line 44
    invoke-interface {p0, v1}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 45
    .line 46
    .line 47
    return-void
.end method
