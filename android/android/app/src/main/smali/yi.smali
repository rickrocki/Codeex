.class public Lyi;
.super Lb73;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public A:Lbu1;

.field public d:Ljava/util/concurrent/Executor;

.field public e:Lpi;

.field public f:Lsi;

.field public g:Lri;

.field public h:Lcd;

.field public i:Lmj3;

.field public j:Lxi;

.field public k:Ljava/lang/String;

.field public l:B

.field public m:Z

.field public n:Z

.field public o:Z

.field public p:Z

.field public q:Z

.field public r:Lbu1;

.field public s:Lbu1;

.field public t:Lbu1;

.field public u:Lbu1;

.field public v:Lbu1;

.field public w:Z

.field public x:Lbu1;

.field public y:I

.field public z:Lbu1;


# direct methods
.method public constructor <init>()V
    .locals 2

    .line 1
    invoke-direct {p0}, Lb73;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    iput-byte v0, p0, Lyi;->l:B

    .line 6
    .line 7
    const/4 v1, 0x1

    .line 8
    iput-boolean v1, p0, Lyi;->w:Z

    .line 9
    .line 10
    iput v0, p0, Lyi;->y:I

    .line 11
    .line 12
    return-void
.end method

.method public static f(Lbu1;Ljava/lang/Object;)V
    .locals 2

    .line 1
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    invoke-virtual {v1}, Landroid/os/Looper;->getThread()Ljava/lang/Thread;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    if-ne v0, v1, :cond_0

    .line 14
    .line 15
    invoke-virtual {p0, p1}, Landroidx/lifecycle/b;->j(Ljava/lang/Object;)V

    .line 16
    .line 17
    .line 18
    return-void

    .line 19
    :cond_0
    invoke-virtual {p0, p1}, Lbu1;->k(Ljava/lang/Object;)V

    .line 20
    .line 21
    .line 22
    return-void
.end method


# virtual methods
.method public final c()I
    .locals 1

    .line 1
    iget-object v0, p0, Lyi;->f:Lsi;

    .line 2
    .line 3
    if-eqz v0, :cond_2

    .line 4
    .line 5
    iget-object p0, p0, Lyi;->g:Lri;

    .line 6
    .line 7
    iget v0, v0, Lsi;->e:I

    .line 8
    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    return v0

    .line 12
    :cond_0
    if-eqz p0, :cond_1

    .line 13
    .line 14
    const/16 p0, 0xf

    .line 15
    .line 16
    return p0

    .line 17
    :cond_1
    const/16 p0, 0xff

    .line 18
    .line 19
    return p0

    .line 20
    :cond_2
    const/4 p0, 0x0

    .line 21
    return p0
.end method

.method public final d(I)V
    .locals 1

    .line 1
    iget-object v0, p0, Lyi;->z:Lbu1;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    new-instance v0, Lbu1;

    .line 6
    .line 7
    invoke-direct {v0}, Landroidx/lifecycle/b;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object v0, p0, Lyi;->z:Lbu1;

    .line 11
    .line 12
    :cond_0
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    invoke-static {v0, p0}, Lyi;->f(Lbu1;Ljava/lang/Object;)V

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method public final e(Z)V
    .locals 1

    .line 1
    iget-object v0, p0, Lyi;->v:Lbu1;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    new-instance v0, Lbu1;

    .line 6
    .line 7
    invoke-direct {v0}, Landroidx/lifecycle/b;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object v0, p0, Lyi;->v:Lbu1;

    .line 11
    .line 12
    :cond_0
    invoke-static {p1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    invoke-static {v0, p0}, Lyi;->f(Lbu1;Ljava/lang/Object;)V

    .line 17
    .line 18
    .line 19
    return-void
.end method
