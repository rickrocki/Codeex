.class public final Lzv1;
.super Lbu1;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic l:Law1;

.field public final synthetic m:Lm30;


# direct methods
.method public constructor <init>(Law1;Lm30;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lzv1;->l:Law1;

    .line 2
    .line 3
    iput-object p2, p0, Lzv1;->m:Lm30;

    .line 4
    .line 5
    const/4 p1, 0x0

    .line 6
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    invoke-direct {p0, p1}, Landroidx/lifecycle/b;-><init>(Ljava/lang/Object;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final g()V
    .locals 2

    .line 1
    iget-object v0, p0, Lzv1;->l:Law1;

    .line 2
    .line 3
    iget-boolean v1, v0, Law1;->X:Z

    .line 4
    .line 5
    if-eqz v1, :cond_0

    .line 6
    .line 7
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    iget-object p0, p0, Lzv1;->m:Lm30;

    .line 15
    .line 16
    invoke-virtual {p0, v0, v1}, Lm30;->a(Lfd2;Ljava/util/concurrent/Executor;)V

    .line 17
    .line 18
    .line 19
    :cond_0
    return-void
.end method

.method public final h()V
    .locals 2

    .line 1
    iget-object v0, p0, Lzv1;->l:Law1;

    .line 2
    .line 3
    iget-boolean v1, v0, Law1;->X:Z

    .line 4
    .line 5
    if-eqz v1, :cond_0

    .line 6
    .line 7
    iget-object p0, p0, Lzv1;->m:Lm30;

    .line 8
    .line 9
    invoke-virtual {p0, v0}, Lm30;->b(Lfd2;)V

    .line 10
    .line 11
    .line 12
    :cond_0
    return-void
.end method
