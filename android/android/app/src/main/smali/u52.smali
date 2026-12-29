.class public final Lu52;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lru;


# static fields
.field public static final X:Lu52;


# instance fields
.field public final W:Lcl1;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lu52;

    .line 2
    .line 3
    new-instance v1, Lcl1;

    .line 4
    .line 5
    invoke-direct {v1}, Lcl1;-><init>()V

    .line 6
    .line 7
    .line 8
    invoke-direct {v0, v1}, Lu52;-><init>(Lcl1;)V

    .line 9
    .line 10
    .line 11
    sput-object v0, Lu52;->X:Lu52;

    .line 12
    .line 13
    return-void
.end method

.method public constructor <init>(Lcl1;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lu52;->W:Lcl1;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final a()Ljava/util/ArrayList;
    .locals 0

    .line 1
    iget-object p0, p0, Lu52;->W:Lcl1;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcl1;->a()Ljava/util/ArrayList;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final varargs b(Ljl1;Lyu;[Lk23;)Lfq;
    .locals 11

    .line 1
    iget-object p0, p0, Lu52;->W:Lcl1;

    .line 2
    .line 3
    array-length v0, p3

    .line 4
    invoke-static {p3, v0}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 5
    .line 6
    .line 7
    move-result-object p3

    .line 8
    check-cast p3, [Lk23;

    .line 9
    .line 10
    const-string v0, "CX:bindToLifecycle"

    .line 11
    .line 12
    invoke-static {v0}, Lyy3;->g(Ljava/lang/String;)Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    invoke-static {v0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    :try_start_0
    invoke-virtual {p0}, Lcl1;->i()I

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    const/4 v1, 0x2

    .line 24
    if-eq v0, v1, :cond_0

    .line 25
    .line 26
    const/4 v0, 0x1

    .line 27
    invoke-virtual {p0, v0}, Lcl1;->n(I)V

    .line 28
    .line 29
    .line 30
    new-instance v1, Lnk1;

    .line 31
    .line 32
    invoke-static {p3}, Lbb;->t([Ljava/lang/Object;)Ljava/util/ArrayList;

    .line 33
    .line 34
    .line 35
    move-result-object v2

    .line 36
    sget-object v3, Lvk0;->W:Lvk0;

    .line 37
    .line 38
    const/4 v9, 0x0

    .line 39
    const/16 v10, 0xd78

    .line 40
    .line 41
    const/4 v4, 0x0

    .line 42
    const/4 v5, 0x0

    .line 43
    const/4 v6, 0x0

    .line 44
    const/4 v7, 0x0

    .line 45
    const/4 v8, 0x0

    .line 46
    invoke-direct/range {v1 .. v10}, Lmk2;-><init>(Ljava/util/ArrayList;Ljava/util/List;Landroid/util/Range;Ljava/util/Set;Ljava/util/List;IZLi02;I)V

    .line 47
    .line 48
    .line 49
    const/4 p3, 0x0

    .line 50
    invoke-virtual {p0, p1, p2, p3, v1}, Lcl1;->b(Ljl1;Lyu;Lyu;Lmk2;)Landroidx/camera/lifecycle/LifecycleCamera;

    .line 51
    .line 52
    .line 53
    move-result-object p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 54
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 55
    .line 56
    .line 57
    return-object p0

    .line 58
    :cond_0
    :try_start_1
    new-instance p0, Ljava/lang/UnsupportedOperationException;

    .line 59
    .line 60
    const-string p1, "bindToLifecycle for single camera is not supported in concurrent camera mode, call unbindAll() first"

    .line 61
    .line 62
    invoke-direct {p0, p1}, Ljava/lang/UnsupportedOperationException;-><init>(Ljava/lang/String;)V

    .line 63
    .line 64
    .line 65
    throw p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 66
    :catchall_0
    move-exception v0

    .line 67
    move-object p0, v0

    .line 68
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 69
    .line 70
    .line 71
    throw p0
.end method
