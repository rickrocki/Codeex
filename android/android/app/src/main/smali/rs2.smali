.class public final synthetic Lrs2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lmb;


# instance fields
.field public final synthetic W:Lts2;

.field public final synthetic X:Lss2;

.field public final synthetic Y:S

.field public final synthetic Z:Lrf;

.field public final synthetic a0:Lrf;


# direct methods
.method public synthetic constructor <init>(Lts2;Lss2;ILrf;Lrf;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lrs2;->W:Lts2;

    .line 5
    .line 6
    iput-object p2, p0, Lrs2;->X:Lss2;

    .line 7
    .line 8
    iput-short p3, p0, Lrs2;->Y:S

    .line 9
    .line 10
    iput-object p4, p0, Lrs2;->Z:Lrf;

    .line 11
    .line 12
    iput-object p5, p0, Lrs2;->a0:Lrf;

    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final apply(Ljava/lang/Object;)Lom1;
    .locals 8

    .line 1
    iget-object v0, p0, Lrs2;->X:Lss2;

    .line 2
    .line 3
    move-object v2, p1

    .line 4
    check-cast v2, Landroid/view/Surface;

    .line 5
    .line 6
    iget-object p1, p0, Lrs2;->W:Lts2;

    .line 7
    .line 8
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    const/4 v7, 0x1

    .line 15
    :try_start_0
    invoke-virtual {v0}, Lzc0;->d()V
    :try_end_0
    .catch Lyc0; {:try_start_0 .. :try_end_0} :catch_0

    .line 16
    .line 17
    .line 18
    new-instance v1, Lxs2;

    .line 19
    .line 20
    iget-object p1, p1, Lts2;->g:Lqf;

    .line 21
    .line 22
    iget-object v4, p1, Lqf;->a:Landroid/util/Size;

    .line 23
    .line 24
    iget-short v3, p0, Lrs2;->Y:S

    .line 25
    .line 26
    iget-object v5, p0, Lrs2;->Z:Lrf;

    .line 27
    .line 28
    iget-object v6, p0, Lrs2;->a0:Lrf;

    .line 29
    .line 30
    invoke-direct/range {v1 .. v6}, Lxs2;-><init>(Landroid/view/Surface;ILandroid/util/Size;Lrf;Lrf;)V

    .line 31
    .line 32
    .line 33
    new-instance p0, Lqs2;

    .line 34
    .line 35
    invoke-direct {p0, v0, v7}, Lqs2;-><init>(Lss2;B)V

    .line 36
    .line 37
    .line 38
    invoke-static {}, Lif0;->a()Lif0;

    .line 39
    .line 40
    .line 41
    move-result-object p1

    .line 42
    iget-object v2, v1, Lxs2;->g0:Lfn;

    .line 43
    .line 44
    iget-object v2, v2, Lfn;->X:Len;

    .line 45
    .line 46
    invoke-virtual {v2, p0, p1}, Ln0;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 47
    .line 48
    .line 49
    iget-object p0, v0, Lss2;->q:Lxs2;

    .line 50
    .line 51
    if-eqz p0, :cond_0

    .line 52
    .line 53
    const/4 v7, 0x0

    .line 54
    :cond_0
    const-string p0, "Consumer can only be linked once."

    .line 55
    .line 56
    invoke-static {p0, v7}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 57
    .line 58
    .line 59
    iput-object v1, v0, Lss2;->q:Lxs2;

    .line 60
    .line 61
    invoke-static {v1}, Lxf2;->e(Ljava/lang/Object;)Lud1;

    .line 62
    .line 63
    .line 64
    move-result-object p0

    .line 65
    return-object p0

    .line 66
    :catch_0
    move-exception v0

    .line 67
    move-object p0, v0

    .line 68
    new-instance p1, Lud1;

    .line 69
    .line 70
    invoke-direct {p1, p0, v7}, Lud1;-><init>(Ljava/lang/Object;B)V

    .line 71
    .line 72
    .line 73
    return-object p1
.end method
