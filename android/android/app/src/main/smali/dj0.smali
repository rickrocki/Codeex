.class public abstract Ldj0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:Ljava/lang/String;

.field public static final b:Ljava/lang/String;

.field public static final c:Ljava/lang/String;

.field public static final d:Ljava/lang/String;

.field public static final e:Lxt2;

.field public static final f:Lxt2;

.field public static final g:Lxt2;


# direct methods
.method static constructor <clinit>()V
    .locals 3

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/16 v2, 0x1d

    .line 5
    .line 6
    if-lt v0, v2, :cond_0

    .line 7
    .line 8
    const-string v2, "audio/opus"

    .line 9
    .line 10
    goto :goto_0

    .line 11
    :cond_0
    move-object v2, v1

    .line 12
    :goto_0
    sput-object v2, Ldj0;->a:Ljava/lang/String;

    .line 13
    .line 14
    const/16 v2, 0x21

    .line 15
    .line 16
    if-lt v0, v2, :cond_1

    .line 17
    .line 18
    const-string v2, "video/dolby-vision"

    .line 19
    .line 20
    goto :goto_1

    .line 21
    :cond_1
    move-object v2, v1

    .line 22
    :goto_1
    sput-object v2, Ldj0;->b:Ljava/lang/String;

    .line 23
    .line 24
    const/16 v2, 0x22

    .line 25
    .line 26
    if-lt v0, v2, :cond_2

    .line 27
    .line 28
    const-string v2, "video/av01"

    .line 29
    .line 30
    goto :goto_2

    .line 31
    :cond_2
    move-object v2, v1

    .line 32
    :goto_2
    sput-object v2, Ldj0;->c:Ljava/lang/String;

    .line 33
    .line 34
    const/16 v2, 0x24

    .line 35
    .line 36
    if-lt v0, v2, :cond_3

    .line 37
    .line 38
    const-string v1, "video/apv"

    .line 39
    .line 40
    :cond_3
    sput-object v1, Ldj0;->d:Ljava/lang/String;

    .line 41
    .line 42
    new-instance v0, Lz3;

    .line 43
    .line 44
    const/16 v1, 0x8

    .line 45
    .line 46
    invoke-direct {v0, v1}, Lz3;-><init>(B)V

    .line 47
    .line 48
    .line 49
    new-instance v1, Lxt2;

    .line 50
    .line 51
    invoke-direct {v1, v0}, Lxt2;-><init>(Lsy0;)V

    .line 52
    .line 53
    .line 54
    sput-object v1, Ldj0;->e:Lxt2;

    .line 55
    .line 56
    new-instance v0, Lz3;

    .line 57
    .line 58
    const/16 v1, 0x9

    .line 59
    .line 60
    invoke-direct {v0, v1}, Lz3;-><init>(B)V

    .line 61
    .line 62
    .line 63
    new-instance v1, Lxt2;

    .line 64
    .line 65
    invoke-direct {v1, v0}, Lxt2;-><init>(Lsy0;)V

    .line 66
    .line 67
    .line 68
    sput-object v1, Ldj0;->f:Lxt2;

    .line 69
    .line 70
    new-instance v0, Lz3;

    .line 71
    .line 72
    const/16 v1, 0xa

    .line 73
    .line 74
    invoke-direct {v0, v1}, Lz3;-><init>(B)V

    .line 75
    .line 76
    .line 77
    new-instance v1, Lxt2;

    .line 78
    .line 79
    invoke-direct {v1, v0}, Lxt2;-><init>(Lsy0;)V

    .line 80
    .line 81
    .line 82
    sput-object v1, Ldj0;->g:Lxt2;

    .line 83
    .line 84
    return-void
.end method

.method public static a()Lhv0;
    .locals 4

    .line 1
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 4
    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 8
    .line 9
    .line 10
    move-result-object v2

    .line 11
    invoke-virtual {v0, v2}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object v3

    .line 15
    if-nez v3, :cond_0

    .line 16
    .line 17
    new-instance v3, Ljava/util/LinkedHashMap;

    .line 18
    .line 19
    invoke-direct {v3}, Ljava/util/LinkedHashMap;-><init>()V

    .line 20
    .line 21
    .line 22
    invoke-interface {v0, v2, v3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    :cond_0
    check-cast v3, Ljava/util/Map;

    .line 26
    .line 27
    new-instance v2, Lpw;

    .line 28
    .line 29
    invoke-direct {v2, v1, v3}, Lpw;-><init>(ILjava/util/Map;)V

    .line 30
    .line 31
    .line 32
    sget-object v1, Ldj0;->b:Ljava/lang/String;

    .line 33
    .line 34
    invoke-static {v1}, Lq20;->h(Ljava/lang/Object;)Ljava/util/List;

    .line 35
    .line 36
    .line 37
    move-result-object v1

    .line 38
    invoke-static {}, Ldj0;->d()Ljava/util/List;

    .line 39
    .line 40
    .line 41
    move-result-object v3

    .line 42
    invoke-virtual {v2, v1, v3}, Lpw;->d(Ljava/util/List;Ljava/util/List;)V

    .line 43
    .line 44
    .line 45
    new-instance v1, Lhv0;

    .line 46
    .line 47
    invoke-direct {v1, v0}, Lhv0;-><init>(Ljava/util/LinkedHashMap;)V

    .line 48
    .line 49
    .line 50
    return-object v1
.end method

.method public static b()Lhv0;
    .locals 5

    .line 1
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 4
    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 8
    .line 9
    .line 10
    move-result-object v2

    .line 11
    invoke-virtual {v0, v2}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object v3

    .line 15
    if-nez v3, :cond_0

    .line 16
    .line 17
    new-instance v3, Ljava/util/LinkedHashMap;

    .line 18
    .line 19
    invoke-direct {v3}, Ljava/util/LinkedHashMap;-><init>()V

    .line 20
    .line 21
    .line 22
    invoke-interface {v0, v2, v3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    :cond_0
    check-cast v3, Ljava/util/Map;

    .line 26
    .line 27
    new-instance v2, Lpw;

    .line 28
    .line 29
    invoke-direct {v2, v1, v3}, Lpw;-><init>(ILjava/util/Map;)V

    .line 30
    .line 31
    .line 32
    sget-object v1, Ldj0;->c:Ljava/lang/String;

    .line 33
    .line 34
    sget-object v3, Ldj0;->d:Ljava/lang/String;

    .line 35
    .line 36
    const-string v4, "video/hevc"

    .line 37
    .line 38
    filled-new-array {v4, v1, v3}, [Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object v1

    .line 42
    invoke-static {v1}, Lbb;->t([Ljava/lang/Object;)Ljava/util/ArrayList;

    .line 43
    .line 44
    .line 45
    move-result-object v1

    .line 46
    invoke-static {}, Ldj0;->d()Ljava/util/List;

    .line 47
    .line 48
    .line 49
    move-result-object v3

    .line 50
    invoke-virtual {v2, v1, v3}, Lpw;->d(Ljava/util/List;Ljava/util/List;)V

    .line 51
    .line 52
    .line 53
    new-instance v1, Lhv0;

    .line 54
    .line 55
    invoke-direct {v1, v0}, Lhv0;-><init>(Ljava/util/LinkedHashMap;)V

    .line 56
    .line 57
    .line 58
    return-object v1
.end method

.method public static c()Lhv0;
    .locals 5

    .line 1
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 4
    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 8
    .line 9
    .line 10
    move-result-object v2

    .line 11
    invoke-virtual {v0, v2}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object v3

    .line 15
    if-nez v3, :cond_0

    .line 16
    .line 17
    new-instance v3, Ljava/util/LinkedHashMap;

    .line 18
    .line 19
    invoke-direct {v3}, Ljava/util/LinkedHashMap;-><init>()V

    .line 20
    .line 21
    .line 22
    invoke-interface {v0, v2, v3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    :cond_0
    check-cast v3, Ljava/util/Map;

    .line 26
    .line 27
    new-instance v2, Lpw;

    .line 28
    .line 29
    invoke-direct {v2, v1, v3}, Lpw;-><init>(ILjava/util/Map;)V

    .line 30
    .line 31
    .line 32
    sget-object v1, Ldj0;->c:Ljava/lang/String;

    .line 33
    .line 34
    sget-object v3, Ldj0;->d:Ljava/lang/String;

    .line 35
    .line 36
    const-string v4, "video/hevc"

    .line 37
    .line 38
    filled-new-array {v4, v1, v3}, [Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object v1

    .line 42
    invoke-static {v1}, Lbb;->t([Ljava/lang/Object;)Ljava/util/ArrayList;

    .line 43
    .line 44
    .line 45
    move-result-object v1

    .line 46
    invoke-static {}, Ldj0;->d()Ljava/util/List;

    .line 47
    .line 48
    .line 49
    move-result-object v3

    .line 50
    invoke-virtual {v2, v1, v3}, Lpw;->d(Ljava/util/List;Ljava/util/List;)V

    .line 51
    .line 52
    .line 53
    new-instance v1, Lhv0;

    .line 54
    .line 55
    invoke-direct {v1, v0}, Lhv0;-><init>(Ljava/util/LinkedHashMap;)V

    .line 56
    .line 57
    .line 58
    return-object v1
.end method

.method public static d()Ljava/util/List;
    .locals 1

    .line 1
    sget-object v0, Ldj0;->f:Lxt2;

    .line 2
    .line 3
    invoke-virtual {v0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, Ljava/util/List;

    .line 8
    .line 9
    return-object v0
.end method

.method public static e()Ljava/util/List;
    .locals 1

    .line 1
    sget-object v0, Ldj0;->g:Lxt2;

    .line 2
    .line 3
    invoke-virtual {v0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, Ljava/util/List;

    .line 8
    .line 9
    return-object v0
.end method
