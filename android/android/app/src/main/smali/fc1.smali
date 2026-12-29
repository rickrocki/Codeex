.class public final Lfc1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lwb1;


# instance fields
.field public final synthetic a:Lfn0;

.field public final synthetic b:Lr81;

.field public final synthetic c:Ls81;

.field public final synthetic d:Lpc2;

.field public final synthetic e:Lzw;


# direct methods
.method public constructor <init>(Lfn0;Lr81;Ls81;Lpc2;Lzw;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lfc1;->a:Lfn0;

    .line 5
    .line 6
    iput-object p2, p0, Lfc1;->b:Lr81;

    .line 7
    .line 8
    iput-object p3, p0, Lfc1;->c:Ls81;

    .line 9
    .line 10
    iput-object p4, p0, Lfc1;->d:Lpc2;

    .line 11
    .line 12
    iput-object p5, p0, Lfc1;->e:Lzw;

    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final a(Lcc1;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lfc1;->d:Lpc2;

    .line 2
    .line 3
    iget-object v0, v0, Lpc2;->W:Ljava/lang/Object;

    .line 4
    .line 5
    const/4 v1, 0x0

    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    check-cast v0, Lsd0;

    .line 9
    .line 10
    iget-object v0, v0, Lsd0;->a:Ljava/util/concurrent/atomic/AtomicReference;

    .line 11
    .line 12
    invoke-virtual {v0, v1}, Ljava/util/concurrent/atomic/AtomicReference;->set(Ljava/lang/Object;)V

    .line 13
    .line 14
    .line 15
    new-instance v0, Lye2;

    .line 16
    .line 17
    invoke-direct {v0, p1}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 18
    .line 19
    .line 20
    iget-object p0, p0, Lfc1;->e:Lzw;

    .line 21
    .line 22
    invoke-virtual {p0, v0}, Lzw;->resumeWith(Ljava/lang/Object;)V

    .line 23
    .line 24
    .line 25
    return-void

    .line 26
    :cond_0
    const-string p0, "delegatingCallback"

    .line 27
    .line 28
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    throw v1
.end method

.method public final b(I)V
    .locals 0

    .line 1
    iget-object p0, p0, Lfc1;->b:Lr81;

    .line 2
    .line 3
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    invoke-virtual {p0, p1}, Lr81;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final c(Lxb1;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lfc1;->d:Lpc2;

    .line 5
    .line 6
    iget-object v0, v0, Lpc2;->W:Ljava/lang/Object;

    .line 7
    .line 8
    const/4 v1, 0x0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    check-cast v0, Lsd0;

    .line 12
    .line 13
    iget-object v0, v0, Lsd0;->a:Ljava/util/concurrent/atomic/AtomicReference;

    .line 14
    .line 15
    invoke-virtual {v0, v1}, Ljava/util/concurrent/atomic/AtomicReference;->set(Ljava/lang/Object;)V

    .line 16
    .line 17
    .line 18
    iget-object p0, p0, Lfc1;->e:Lzw;

    .line 19
    .line 20
    invoke-virtual {p0, p1}, Lzw;->resumeWith(Ljava/lang/Object;)V

    .line 21
    .line 22
    .line 23
    return-void

    .line 24
    :cond_0
    const-string p0, "delegatingCallback"

    .line 25
    .line 26
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 27
    .line 28
    .line 29
    throw v1
.end method

.method public final d(Landroid/graphics/Bitmap;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lfc1;->c:Ls81;

    .line 5
    .line 6
    invoke-virtual {p0, p1}, Ls81;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final e()V
    .locals 0

    .line 1
    iget-object p0, p0, Lfc1;->a:Lfn0;

    .line 2
    .line 3
    invoke-virtual {p0}, Lfn0;->invoke()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    return-void
.end method
