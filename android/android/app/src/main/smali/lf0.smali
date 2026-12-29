.class public final Llf0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Z

.field public final b:Ljava/lang/String;

.field public final c:Ljr2;

.field public final d:I

.field public final e:I

.field public final f:I

.field public final g:Ljb0;

.field public final h:Lew1;

.field public final i:Lfw1;

.field public final j:Landroid/content/Context;


# direct methods
.method public constructor <init>(Lag3;)V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p1, Lag3;->Z:Ljava/lang/Object;

    .line 5
    .line 6
    check-cast v0, Landroid/content/Context;

    .line 7
    .line 8
    iput-object v0, p0, Llf0;->j:Landroid/content/Context;

    .line 9
    .line 10
    iget-object v0, p1, Lag3;->X:Ljava/lang/Object;

    .line 11
    .line 12
    check-cast v0, Lhb0;

    .line 13
    .line 14
    const/4 v1, 0x1

    .line 15
    if-nez v0, :cond_0

    .line 16
    .line 17
    new-instance v0, Lhb0;

    .line 18
    .line 19
    invoke-direct {v0, p0, v1}, Lhb0;-><init>(Ljava/lang/Object;B)V

    .line 20
    .line 21
    .line 22
    iput-object v0, p1, Lag3;->X:Ljava/lang/Object;

    .line 23
    .line 24
    :cond_0
    iput-boolean v1, p0, Llf0;->a:Z

    .line 25
    .line 26
    const-string v1, "image_cache"

    .line 27
    .line 28
    iput-object v1, p0, Llf0;->b:Ljava/lang/String;

    .line 29
    .line 30
    iput-object v0, p0, Llf0;->c:Ljr2;

    .line 31
    .line 32
    const/high16 v0, 0x2800000

    .line 33
    .line 34
    iput v0, p0, Llf0;->d:I

    .line 35
    .line 36
    const/high16 v0, 0xa00000

    .line 37
    .line 38
    iput v0, p0, Llf0;->e:I

    .line 39
    .line 40
    const/high16 v0, 0x200000

    .line 41
    .line 42
    iput v0, p0, Llf0;->f:I

    .line 43
    .line 44
    iget-object p1, p1, Lag3;->Y:Ljava/lang/Object;

    .line 45
    .line 46
    check-cast p1, Ljb0;

    .line 47
    .line 48
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 49
    .line 50
    .line 51
    iput-object p1, p0, Llf0;->g:Ljb0;

    .line 52
    .line 53
    const-class p1, Lew1;

    .line 54
    .line 55
    monitor-enter p1

    .line 56
    :try_start_0
    sget-object v0, Lew1;->W:Lew1;

    .line 57
    .line 58
    if-nez v0, :cond_1

    .line 59
    .line 60
    new-instance v0, Lew1;

    .line 61
    .line 62
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 63
    .line 64
    .line 65
    sput-object v0, Lew1;->W:Lew1;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 66
    .line 67
    :cond_1
    monitor-exit p1

    .line 68
    iput-object v0, p0, Llf0;->h:Lew1;

    .line 69
    .line 70
    const-class v0, Lfw1;

    .line 71
    .line 72
    monitor-enter v0

    .line 73
    :try_start_1
    sget-object p1, Lfw1;->W:Lfw1;

    .line 74
    .line 75
    if-nez p1, :cond_2

    .line 76
    .line 77
    new-instance p1, Lfw1;

    .line 78
    .line 79
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 80
    .line 81
    .line 82
    sput-object p1, Lfw1;->W:Lfw1;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 83
    .line 84
    :cond_2
    monitor-exit v0

    .line 85
    iput-object p1, p0, Llf0;->i:Lfw1;

    .line 86
    .line 87
    return-void

    .line 88
    :goto_0
    :try_start_2
    monitor-exit v0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 89
    throw p0

    .line 90
    :catchall_0
    move-exception p0

    .line 91
    goto :goto_0

    .line 92
    :goto_1
    :try_start_3
    monitor-exit p1
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 93
    throw p0

    .line 94
    :catchall_1
    move-exception p0

    .line 95
    goto :goto_1
.end method
