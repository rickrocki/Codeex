.class public final Lc42;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lya2;


# instance fields
.field public final a:Lkotlin/jvm/functions/Function1;

.field public final b:Lp70;

.field public final c:Ljava/lang/Object;

.field public volatile d:Lb42;


# direct methods
.method public constructor <init>(Lp70;Lkotlin/jvm/functions/Function1;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p2, p0, Lc42;->a:Lkotlin/jvm/functions/Function1;

    .line 5
    .line 6
    iput-object p1, p0, Lc42;->b:Lp70;

    .line 7
    .line 8
    new-instance p1, Ljava/lang/Object;

    .line 9
    .line 10
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lc42;->c:Ljava/lang/Object;

    .line 14
    .line 15
    return-void
.end method


# virtual methods
.method public final getValue(Ljava/lang/Object;Lqj1;)Ljava/lang/Object;
    .locals 7

    .line 1
    check-cast p1, Landroid/content/Context;

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    iget-object p2, p0, Lc42;->d:Lb42;

    .line 10
    .line 11
    if-nez p2, :cond_1

    .line 12
    .line 13
    iget-object p2, p0, Lc42;->c:Ljava/lang/Object;

    .line 14
    .line 15
    monitor-enter p2

    .line 16
    :try_start_0
    iget-object v0, p0, Lc42;->d:Lb42;

    .line 17
    .line 18
    if-nez v0, :cond_0

    .line 19
    .line 20
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 21
    .line 22
    .line 23
    move-result-object p1

    .line 24
    iget-object v0, p0, Lc42;->a:Lkotlin/jvm/functions/Function1;

    .line 25
    .line 26
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    invoke-interface {v0, p1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    check-cast v0, Ljava/util/List;

    .line 34
    .line 35
    iget-object v1, p0, Lc42;->b:Lp70;

    .line 36
    .line 37
    new-instance v2, Lqw;

    .line 38
    .line 39
    invoke-direct {v2, p1, p0}, Lqw;-><init>(Landroid/content/Context;Lc42;)V

    .line 40
    .line 41
    .line 42
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 43
    .line 44
    .line 45
    new-instance p1, Lnr0;

    .line 46
    .line 47
    new-instance v3, Lh32;

    .line 48
    .line 49
    const/4 v4, 0x1

    .line 50
    invoke-direct {v3, v2, v4}, Lh32;-><init>(Ljava/lang/Object;B)V

    .line 51
    .line 52
    .line 53
    invoke-direct {p1, v3}, Lnr0;-><init>(Lh32;)V

    .line 54
    .line 55
    .line 56
    new-instance v2, Lb42;

    .line 57
    .line 58
    new-instance v3, La24;

    .line 59
    .line 60
    invoke-direct {v3}, Ljava/lang/Object;-><init>()V

    .line 61
    .line 62
    .line 63
    new-instance v4, Lmn;

    .line 64
    .line 65
    const/16 v5, 0x8

    .line 66
    .line 67
    const/4 v6, 0x0

    .line 68
    invoke-direct {v4, v0, v6, v5}, Lmn;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 69
    .line 70
    .line 71
    invoke-static {v4}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 72
    .line 73
    .line 74
    move-result-object v0

    .line 75
    new-instance v4, Lma0;

    .line 76
    .line 77
    invoke-direct {v4, p1, v0, v3, v1}, Lma0;-><init>(Lnr0;Ljava/util/List;La24;Lp70;)V

    .line 78
    .line 79
    .line 80
    invoke-direct {v2, v4}, Lb42;-><init>(Lr90;)V

    .line 81
    .line 82
    .line 83
    new-instance p1, Lb42;

    .line 84
    .line 85
    invoke-direct {p1, v2}, Lb42;-><init>(Lr90;)V

    .line 86
    .line 87
    .line 88
    iput-object p1, p0, Lc42;->d:Lb42;

    .line 89
    .line 90
    :cond_0
    iget-object p0, p0, Lc42;->d:Lb42;

    .line 91
    .line 92
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 93
    .line 94
    .line 95
    monitor-exit p2

    .line 96
    return-object p0

    .line 97
    :catchall_0
    move-exception p0

    .line 98
    monitor-exit p2

    .line 99
    throw p0

    .line 100
    :cond_1
    return-object p2
.end method
