.class public final Lbx2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Ln60;

.field public final b:Ln60;

.field public final c:Li70;

.field public final d:Li70;

.field public final e:Li70;

.field public final f:Lxt2;

.field public final g:Lxt2;


# direct methods
.method public constructor <init>(Ln60;Ln60;Ljava/util/concurrent/ScheduledExecutorService;Li70;Ljava/util/concurrent/ScheduledExecutorService;Li70;Ljava/util/concurrent/ScheduledExecutorService;Li70;Lh32;Lca3;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual {p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 20
    .line 21
    .line 22
    iput-object p1, p0, Lbx2;->a:Ln60;

    .line 23
    .line 24
    iput-object p2, p0, Lbx2;->b:Ln60;

    .line 25
    .line 26
    iput-object p4, p0, Lbx2;->c:Li70;

    .line 27
    .line 28
    iput-object p6, p0, Lbx2;->d:Li70;

    .line 29
    .line 30
    iput-object p8, p0, Lbx2;->e:Li70;

    .line 31
    .line 32
    new-instance p1, Lh32;

    .line 33
    .line 34
    const/16 p2, 0xe

    .line 35
    .line 36
    invoke-direct {p1, p9, p2}, Lh32;-><init>(Ljava/lang/Object;B)V

    .line 37
    .line 38
    .line 39
    new-instance p2, Lxt2;

    .line 40
    .line 41
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 42
    .line 43
    .line 44
    iput-object p2, p0, Lbx2;->f:Lxt2;

    .line 45
    .line 46
    new-instance p1, Lh32;

    .line 47
    .line 48
    const/16 p2, 0xf

    .line 49
    .line 50
    invoke-direct {p1, p10, p2}, Lh32;-><init>(Ljava/lang/Object;B)V

    .line 51
    .line 52
    .line 53
    new-instance p2, Lxt2;

    .line 54
    .line 55
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 56
    .line 57
    .line 58
    iput-object p2, p0, Lbx2;->g:Lxt2;

    .line 59
    .line 60
    return-void
.end method


# virtual methods
.method public final a()Landroid/os/Handler;
    .locals 0

    .line 1
    iget-object p0, p0, Lbx2;->f:Lxt2;

    .line 2
    .line 3
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Landroid/os/Handler;

    .line 8
    .line 9
    return-object p0
.end method

.method public final b(JLkotlin/jvm/functions/Function1;)Ljava/lang/Object;
    .locals 7

    .line 1
    :try_start_0
    iget-object v0, p0, Lbx2;->c:Li70;

    .line 2
    .line 3
    new-instance v1, Lfz;

    .line 4
    .line 5
    const/4 v6, 0x0

    .line 6
    move-object v2, p0

    .line 7
    move-wide v4, p1

    .line 8
    move-object v3, p3

    .line 9
    invoke-direct/range {v1 .. v6}, Lfz;-><init>(Lbx2;Lkotlin/jvm/functions/Function1;JLq60;)V

    .line 10
    .line 11
    .line 12
    invoke-static {v0, v1}, Lvv3;->b(Lg70;Lkotlin/jvm/functions/Function2;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/InterruptedException; {:try_start_0 .. :try_end_0} :catch_0

    .line 16
    return-object p0

    .line 17
    :catch_0
    move-exception v0

    .line 18
    move-object p0, v0

    .line 19
    const-string p1, "CXCP"

    .line 20
    .line 21
    const-string p2, "runBlockingCheckedOrNull cancelled by thread interruption"

    .line 22
    .line 23
    invoke-static {p1, p2, p0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 24
    .line 25
    .line 26
    const/4 p0, 0x0

    .line 27
    return-object p0
.end method
