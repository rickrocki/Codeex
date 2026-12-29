.class public final Lkg0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final h:Lhw1;

.field public static final i:Landroid/util/Size;

.field public static final j:Landroid/util/Size;

.field public static final k:Landroid/util/Size;

.field public static volatile l:Lkg0;


# instance fields
.field public final a:Landroid/content/Context;

.field public final b:Leo2;

.field public final c:Lcg2;

.field public final d:Ljava/lang/Object;

.field public volatile e:[Landroid/view/Display;

.field public final f:Landroid/hardware/display/DisplayManager;

.field public volatile g:Landroid/util/Size;


# direct methods
.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lhw1;

    .line 2
    .line 3
    const/16 v1, 0xc

    .line 4
    .line 5
    invoke-direct {v0, v1}, Lhw1;-><init>(B)V

    .line 6
    .line 7
    .line 8
    sput-object v0, Lkg0;->h:Lhw1;

    .line 9
    .line 10
    new-instance v0, Landroid/util/Size;

    .line 11
    .line 12
    const/16 v1, 0x780

    .line 13
    .line 14
    const/16 v2, 0x438

    .line 15
    .line 16
    invoke-direct {v0, v1, v2}, Landroid/util/Size;-><init>(II)V

    .line 17
    .line 18
    .line 19
    sput-object v0, Lkg0;->i:Landroid/util/Size;

    .line 20
    .line 21
    new-instance v0, Landroid/util/Size;

    .line 22
    .line 23
    const/16 v1, 0x140

    .line 24
    .line 25
    const/16 v2, 0xf0

    .line 26
    .line 27
    invoke-direct {v0, v1, v2}, Landroid/util/Size;-><init>(II)V

    .line 28
    .line 29
    .line 30
    sput-object v0, Lkg0;->j:Landroid/util/Size;

    .line 31
    .line 32
    new-instance v0, Landroid/util/Size;

    .line 33
    .line 34
    const/16 v1, 0x280

    .line 35
    .line 36
    const/16 v2, 0x1e0

    .line 37
    .line 38
    invoke-direct {v0, v1, v2}, Landroid/util/Size;-><init>(II)V

    .line 39
    .line 40
    .line 41
    sput-object v0, Lkg0;->k:Landroid/util/Size;

    .line 42
    .line 43
    return-void
.end method

.method public constructor <init>(Landroid/content/Context;)V
    .locals 3

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lkg0;->a:Landroid/content/Context;

    .line 5
    .line 6
    new-instance v0, Leo2;

    .line 7
    .line 8
    const/16 v1, 0x14

    .line 9
    .line 10
    invoke-direct {v0, v1}, Leo2;-><init>(B)V

    .line 11
    .line 12
    .line 13
    iput-object v0, p0, Lkg0;->b:Leo2;

    .line 14
    .line 15
    new-instance v0, Lcg2;

    .line 16
    .line 17
    const/16 v1, 0xd

    .line 18
    .line 19
    invoke-direct {v0, v1}, Lcg2;-><init>(B)V

    .line 20
    .line 21
    .line 22
    iput-object v0, p0, Lkg0;->c:Lcg2;

    .line 23
    .line 24
    new-instance v0, Ljava/lang/Object;

    .line 25
    .line 26
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 27
    .line 28
    .line 29
    iput-object v0, p0, Lkg0;->d:Ljava/lang/Object;

    .line 30
    .line 31
    new-instance v0, Ljg0;

    .line 32
    .line 33
    const/4 v1, 0x0

    .line 34
    invoke-direct {v0, p0, v1}, Ljg0;-><init>(Ljava/lang/Object;B)V

    .line 35
    .line 36
    .line 37
    const-string v1, "display"

    .line 38
    .line 39
    invoke-virtual {p1, v1}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    move-result-object p1

    .line 43
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 44
    .line 45
    .line 46
    check-cast p1, Landroid/hardware/display/DisplayManager;

    .line 47
    .line 48
    new-instance v1, Landroid/os/Handler;

    .line 49
    .line 50
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 51
    .line 52
    .line 53
    move-result-object v2

    .line 54
    invoke-direct {v1, v2}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 55
    .line 56
    .line 57
    invoke-virtual {p1, v0, v1}, Landroid/hardware/display/DisplayManager;->registerDisplayListener(Landroid/hardware/display/DisplayManager$DisplayListener;Landroid/os/Handler;)V

    .line 58
    .line 59
    .line 60
    iput-object p1, p0, Lkg0;->f:Landroid/hardware/display/DisplayManager;

    .line 61
    .line 62
    return-void
.end method


# virtual methods
.method public final a()Landroid/util/Size;
    .locals 4

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-virtual {p0, v0}, Lkg0;->b(Z)Landroid/view/Display;

    .line 3
    .line 4
    .line 5
    move-result-object v0

    .line 6
    iget-object v1, p0, Lkg0;->a:Landroid/content/Context;

    .line 7
    .line 8
    invoke-static {v1, v0}, Lnz3;->a(Landroid/content/Context;Landroid/view/Display;)Landroid/util/Size;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    invoke-static {v0}, Ldn2;->a(Landroid/util/Size;)I

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    sget-object v2, Lkg0;->j:Landroid/util/Size;

    .line 17
    .line 18
    invoke-static {v2}, Ldn2;->a(Landroid/util/Size;)I

    .line 19
    .line 20
    .line 21
    move-result v2

    .line 22
    if-ge v1, v2, :cond_1

    .line 23
    .line 24
    iget-object v0, p0, Lkg0;->c:Lcg2;

    .line 25
    .line 26
    iget-object v0, v0, Lcg2;->X:Ljava/lang/Object;

    .line 27
    .line 28
    check-cast v0, Landroidx/camera/camera2/compat/quirk/SmallDisplaySizeQuirk;

    .line 29
    .line 30
    if-eqz v0, :cond_0

    .line 31
    .line 32
    sget-object v0, Landroidx/camera/camera2/compat/quirk/SmallDisplaySizeQuirk;->a:Ljava/util/Map;

    .line 33
    .line 34
    sget-object v1, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 35
    .line 36
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 37
    .line 38
    .line 39
    sget-object v2, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 40
    .line 41
    invoke-virtual {v1, v2}, Ljava/lang/String;->toUpperCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v1

    .line 45
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 46
    .line 47
    .line 48
    invoke-interface {v0, v1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 49
    .line 50
    .line 51
    move-result-object v0

    .line 52
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 53
    .line 54
    .line 55
    check-cast v0, Landroid/util/Size;

    .line 56
    .line 57
    goto :goto_0

    .line 58
    :cond_0
    const/4 v0, 0x0

    .line 59
    :goto_0
    if-nez v0, :cond_1

    .line 60
    .line 61
    sget-object v0, Lkg0;->k:Landroid/util/Size;

    .line 62
    .line 63
    :cond_1
    invoke-virtual {v0}, Landroid/util/Size;->getHeight()I

    .line 64
    .line 65
    .line 66
    move-result v1

    .line 67
    invoke-virtual {v0}, Landroid/util/Size;->getWidth()I

    .line 68
    .line 69
    .line 70
    move-result v2

    .line 71
    if-le v1, v2, :cond_2

    .line 72
    .line 73
    new-instance v1, Landroid/util/Size;

    .line 74
    .line 75
    invoke-virtual {v0}, Landroid/util/Size;->getHeight()I

    .line 76
    .line 77
    .line 78
    move-result v2

    .line 79
    invoke-virtual {v0}, Landroid/util/Size;->getWidth()I

    .line 80
    .line 81
    .line 82
    move-result v0

    .line 83
    invoke-direct {v1, v2, v0}, Landroid/util/Size;-><init>(II)V

    .line 84
    .line 85
    .line 86
    move-object v0, v1

    .line 87
    :cond_2
    sget-object v1, Lkg0;->i:Landroid/util/Size;

    .line 88
    .line 89
    invoke-static {v1}, Ldn2;->a(Landroid/util/Size;)I

    .line 90
    .line 91
    .line 92
    move-result v2

    .line 93
    invoke-static {v0}, Ldn2;->a(Landroid/util/Size;)I

    .line 94
    .line 95
    .line 96
    move-result v3

    .line 97
    if-ge v2, v3, :cond_3

    .line 98
    .line 99
    move-object v0, v1

    .line 100
    :cond_3
    iget-object p0, p0, Lkg0;->b:Leo2;

    .line 101
    .line 102
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 103
    .line 104
    .line 105
    iget-object p0, p0, Leo2;->X:Ljava/lang/Object;

    .line 106
    .line 107
    check-cast p0, Landroidx/camera/camera2/compat/quirk/ExtraCroppingQuirk;

    .line 108
    .line 109
    if-eqz p0, :cond_4

    .line 110
    .line 111
    sget-object p0, Lms2;->W:Lms2;

    .line 112
    .line 113
    invoke-static {p0}, Landroidx/camera/camera2/compat/quirk/ExtraCroppingQuirk;->e(Lms2;)Landroid/util/Size;

    .line 114
    .line 115
    .line 116
    move-result-object p0

    .line 117
    if-eqz p0, :cond_4

    .line 118
    .line 119
    invoke-virtual {p0}, Landroid/util/Size;->getWidth()I

    .line 120
    .line 121
    .line 122
    move-result v1

    .line 123
    invoke-virtual {p0}, Landroid/util/Size;->getHeight()I

    .line 124
    .line 125
    .line 126
    move-result v2

    .line 127
    mul-int/2addr v2, v1

    .line 128
    invoke-virtual {v0}, Landroid/util/Size;->getWidth()I

    .line 129
    .line 130
    .line 131
    move-result v1

    .line 132
    invoke-virtual {v0}, Landroid/util/Size;->getHeight()I

    .line 133
    .line 134
    .line 135
    move-result v3

    .line 136
    mul-int/2addr v3, v1

    .line 137
    if-le v2, v3, :cond_4

    .line 138
    .line 139
    return-object p0

    .line 140
    :cond_4
    return-object v0
.end method

.method public final b(Z)Landroid/view/Display;
    .locals 12

    .line 1
    iget-object v0, p0, Lkg0;->d:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object v1, p0, Lkg0;->e:[Landroid/view/Display;

    .line 5
    .line 6
    if-nez v1, :cond_0

    .line 7
    .line 8
    iget-object v1, p0, Lkg0;->f:Landroid/hardware/display/DisplayManager;

    .line 9
    .line 10
    invoke-virtual {v1}, Landroid/hardware/display/DisplayManager;->getDisplays()[Landroid/view/Display;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    iput-object v1, p0, Lkg0;->e:[Landroid/view/Display;

    .line 15
    .line 16
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 17
    .line 18
    .line 19
    :cond_0
    monitor-exit v0

    .line 20
    array-length v0, v1

    .line 21
    const/4 v2, 0x0

    .line 22
    const/4 v3, 0x1

    .line 23
    if-ne v0, v3, :cond_1

    .line 24
    .line 25
    aget-object p0, v1, v2

    .line 26
    .line 27
    return-object p0

    .line 28
    :cond_1
    array-length v0, v1

    .line 29
    const/4 v4, -0x1

    .line 30
    const/4 v5, 0x0

    .line 31
    move v6, v4

    .line 32
    move-object v7, v5

    .line 33
    move-object v8, v7

    .line 34
    :goto_0
    if-ge v2, v0, :cond_4

    .line 35
    .line 36
    aget-object v9, v1, v2

    .line 37
    .line 38
    iget-object v10, p0, Lkg0;->a:Landroid/content/Context;

    .line 39
    .line 40
    invoke-static {v10, v9}, Lnz3;->a(Landroid/content/Context;Landroid/view/Display;)Landroid/util/Size;

    .line 41
    .line 42
    .line 43
    move-result-object v10

    .line 44
    invoke-virtual {v10}, Landroid/util/Size;->getWidth()I

    .line 45
    .line 46
    .line 47
    move-result v11

    .line 48
    invoke-virtual {v10}, Landroid/util/Size;->getHeight()I

    .line 49
    .line 50
    .line 51
    move-result v10

    .line 52
    mul-int/2addr v10, v11

    .line 53
    if-le v10, v4, :cond_2

    .line 54
    .line 55
    move-object v7, v9

    .line 56
    move v4, v10

    .line 57
    :cond_2
    invoke-virtual {v9}, Landroid/view/Display;->getState()I

    .line 58
    .line 59
    .line 60
    move-result v11

    .line 61
    if-eq v11, v3, :cond_3

    .line 62
    .line 63
    if-le v10, v6, :cond_3

    .line 64
    .line 65
    move-object v8, v9

    .line 66
    move v6, v10

    .line 67
    :cond_3
    add-int/lit8 v2, v2, 0x1

    .line 68
    .line 69
    goto :goto_0

    .line 70
    :cond_4
    if-eqz p1, :cond_5

    .line 71
    .line 72
    if-eqz v8, :cond_5

    .line 73
    .line 74
    move-object v7, v8

    .line 75
    :cond_5
    if-eqz v7, :cond_6

    .line 76
    .line 77
    return-object v7

    .line 78
    :cond_6
    invoke-static {v1}, Ljava/util/Arrays;->toString([Ljava/lang/Object;)Ljava/lang/String;

    .line 79
    .line 80
    .line 81
    move-result-object p0

    .line 82
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 83
    .line 84
    .line 85
    const-string p1, "No displays found from "

    .line 86
    .line 87
    const-string v0, "!"

    .line 88
    .line 89
    invoke-static {p0, v0, p1}, Lp42;->d(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 90
    .line 91
    .line 92
    return-object v5

    .line 93
    :catchall_0
    move-exception p0

    .line 94
    monitor-exit v0

    .line 95
    throw p0
.end method

.method public final c()Landroid/util/Size;
    .locals 2

    .line 1
    iget-object v0, p0, Lkg0;->d:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object v1, p0, Lkg0;->g:Landroid/util/Size;

    .line 5
    .line 6
    if-eqz v1, :cond_0

    .line 7
    .line 8
    iget-object p0, p0, Lkg0;->g:Landroid/util/Size;

    .line 9
    .line 10
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    goto :goto_0

    .line 14
    :cond_0
    invoke-virtual {p0}, Lkg0;->a()Landroid/util/Size;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    iput-object v1, p0, Lkg0;->g:Landroid/util/Size;

    .line 19
    .line 20
    iget-object p0, p0, Lkg0;->g:Landroid/util/Size;

    .line 21
    .line 22
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 23
    .line 24
    .line 25
    :goto_0
    monitor-exit v0

    .line 26
    return-object p0

    .line 27
    :catchall_0
    move-exception p0

    .line 28
    monitor-exit v0

    .line 29
    throw p0
.end method
