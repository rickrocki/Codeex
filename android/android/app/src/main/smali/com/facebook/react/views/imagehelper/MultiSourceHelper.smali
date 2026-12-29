.class public final Lcom/facebook/react/views/imagehelper/MultiSourceHelper;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/views/imagehelper/MultiSourceHelper$MultiSourceResult;
    }
.end annotation


# static fields
.field public static final INSTANCE:Lcom/facebook/react/views/imagehelper/MultiSourceHelper;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/views/imagehelper/MultiSourceHelper;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/views/imagehelper/MultiSourceHelper;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/react/views/imagehelper/MultiSourceHelper;->INSTANCE:Lcom/facebook/react/views/imagehelper/MultiSourceHelper;

    .line 7
    .line 8
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic a(Ltc1;ZLcom/facebook/react/views/imagehelper/ImageSource;)Z
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/facebook/react/views/imagehelper/MultiSourceHelper;->getBestSourceForSize$lambda$0(Ltc1;ZLcom/facebook/react/views/imagehelper/ImageSource;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private final findBestCachedSourceForSize(IILjava/util/List;DLkotlin/jvm/functions/Function1;)Lcom/facebook/react/views/imagehelper/ImageSource;
    .locals 5
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(II",
            "Ljava/util/List<",
            "+",
            "Lcom/facebook/react/views/imagehelper/ImageSource;",
            ">;D",
            "Lkotlin/jvm/functions/Function1;",
            ")",
            "Lcom/facebook/react/views/imagehelper/ImageSource;"
        }
    .end annotation

    .line 1
    mul-int/2addr p1, p2

    .line 2
    int-to-double p0, p1

    .line 3
    mul-double/2addr p0, p4

    .line 4
    invoke-interface {p3}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 5
    .line 6
    .line 7
    move-result-object p2

    .line 8
    const/4 p3, 0x0

    .line 9
    const-wide p4, 0x7fefffffffffffffL    # Double.MAX_VALUE

    .line 10
    .line 11
    .line 12
    .line 13
    .line 14
    :cond_0
    :goto_0
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    if-eqz v0, :cond_1

    .line 19
    .line 20
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    check-cast v0, Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 25
    .line 26
    invoke-virtual {v0}, Lcom/facebook/react/views/imagehelper/ImageSource;->getSize()D

    .line 27
    .line 28
    .line 29
    move-result-wide v1

    .line 30
    div-double/2addr v1, p0

    .line 31
    const-wide/high16 v3, 0x3ff0000000000000L    # 1.0

    .line 32
    .line 33
    sub-double/2addr v3, v1

    .line 34
    invoke-static {v3, v4}, Ljava/lang/Math;->abs(D)D

    .line 35
    .line 36
    .line 37
    move-result-wide v1

    .line 38
    cmpg-double v3, v1, p4

    .line 39
    .line 40
    if-gez v3, :cond_0

    .line 41
    .line 42
    invoke-virtual {v0}, Lcom/facebook/react/views/imagehelper/ImageSource;->getCacheControl()Lcom/facebook/react/modules/fresco/ImageCacheControl;

    .line 43
    .line 44
    .line 45
    move-result-object v3

    .line 46
    sget-object v4, Lcom/facebook/react/modules/fresco/ImageCacheControl;->RELOAD:Lcom/facebook/react/modules/fresco/ImageCacheControl;

    .line 47
    .line 48
    if-eq v3, v4, :cond_0

    .line 49
    .line 50
    invoke-interface {p6, v0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 51
    .line 52
    .line 53
    move-result-object v3

    .line 54
    check-cast v3, Ljava/lang/Boolean;

    .line 55
    .line 56
    invoke-virtual {v3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 57
    .line 58
    .line 59
    move-result v3

    .line 60
    if-eqz v3, :cond_0

    .line 61
    .line 62
    move-object p3, v0

    .line 63
    move-wide p4, v1

    .line 64
    goto :goto_0

    .line 65
    :cond_1
    return-object p3
.end method

.method private final findBestSourceForSize(IILjava/util/List;D)Lcom/facebook/react/views/imagehelper/ImageSource;
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(II",
            "Ljava/util/List<",
            "+",
            "Lcom/facebook/react/views/imagehelper/ImageSource;",
            ">;D)",
            "Lcom/facebook/react/views/imagehelper/ImageSource;"
        }
    .end annotation

    .line 1
    mul-int/2addr p1, p2

    .line 2
    int-to-double p0, p1

    .line 3
    mul-double/2addr p0, p4

    .line 4
    invoke-interface {p3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 5
    .line 6
    .line 7
    move-result-object p2

    .line 8
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 9
    .line 10
    .line 11
    move-result p3

    .line 12
    if-nez p3, :cond_0

    .line 13
    .line 14
    const/4 p0, 0x0

    .line 15
    goto :goto_0

    .line 16
    :cond_0
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p3

    .line 20
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 21
    .line 22
    .line 23
    move-result p4

    .line 24
    if-eqz p4, :cond_3

    .line 25
    .line 26
    move-object p4, p3

    .line 27
    check-cast p4, Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 28
    .line 29
    invoke-virtual {p4}, Lcom/facebook/react/views/imagehelper/ImageSource;->getSize()D

    .line 30
    .line 31
    .line 32
    move-result-wide p4

    .line 33
    div-double/2addr p4, p0

    .line 34
    const-wide/high16 v0, 0x3ff0000000000000L    # 1.0

    .line 35
    .line 36
    sub-double p4, v0, p4

    .line 37
    .line 38
    invoke-static {p4, p5}, Ljava/lang/Math;->abs(D)D

    .line 39
    .line 40
    .line 41
    move-result-wide p4

    .line 42
    :cond_1
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    move-result-object v2

    .line 46
    move-object v3, v2

    .line 47
    check-cast v3, Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 48
    .line 49
    invoke-virtual {v3}, Lcom/facebook/react/views/imagehelper/ImageSource;->getSize()D

    .line 50
    .line 51
    .line 52
    move-result-wide v3

    .line 53
    div-double/2addr v3, p0

    .line 54
    sub-double v3, v0, v3

    .line 55
    .line 56
    invoke-static {v3, v4}, Ljava/lang/Math;->abs(D)D

    .line 57
    .line 58
    .line 59
    move-result-wide v3

    .line 60
    invoke-static {p4, p5, v3, v4}, Ljava/lang/Double;->compare(DD)I

    .line 61
    .line 62
    .line 63
    move-result v5

    .line 64
    if-lez v5, :cond_2

    .line 65
    .line 66
    move-object p3, v2

    .line 67
    move-wide p4, v3

    .line 68
    :cond_2
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 69
    .line 70
    .line 71
    move-result v2

    .line 72
    if-nez v2, :cond_1

    .line 73
    .line 74
    :cond_3
    move-object p0, p3

    .line 75
    :goto_0
    check-cast p0, Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 76
    .line 77
    return-object p0
.end method

.method public static final getBestSourceForSize(IILjava/util/List;)Lcom/facebook/react/views/imagehelper/MultiSourceHelper$MultiSourceResult;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(II",
            "Ljava/util/List<",
            "+",
            "Lcom/facebook/react/views/imagehelper/ImageSource;",
            ">;)",
            "Lcom/facebook/react/views/imagehelper/MultiSourceHelper$MultiSourceResult;"
        }
    .end annotation

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    const-wide/high16 v0, 0x3ff0000000000000L    # 1.0

    .line 139
    invoke-static {p0, p1, p2, v0, v1}, Lcom/facebook/react/views/imagehelper/MultiSourceHelper;->getBestSourceForSize(IILjava/util/List;D)Lcom/facebook/react/views/imagehelper/MultiSourceHelper$MultiSourceResult;

    move-result-object p0

    return-object p0
.end method

.method public static final getBestSourceForSize(IILjava/util/List;D)Lcom/facebook/react/views/imagehelper/MultiSourceHelper$MultiSourceResult;
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(II",
            "Ljava/util/List<",
            "+",
            "Lcom/facebook/react/views/imagehelper/ImageSource;",
            ">;D)",
            "Lcom/facebook/react/views/imagehelper/MultiSourceHelper$MultiSourceResult;"
        }
    .end annotation

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    const/4 v5, 0x1

    move v0, p0

    move v1, p1

    move-object v2, p2

    move-wide v3, p3

    .line 138
    invoke-static/range {v0 .. v5}, Lcom/facebook/react/views/imagehelper/MultiSourceHelper;->getBestSourceForSize(IILjava/util/List;DZ)Lcom/facebook/react/views/imagehelper/MultiSourceHelper$MultiSourceResult;

    move-result-object p0

    return-object p0
.end method

.method public static final getBestSourceForSize(IILjava/util/List;DZ)Lcom/facebook/react/views/imagehelper/MultiSourceHelper$MultiSourceResult;
    .locals 9
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(II",
            "Ljava/util/List<",
            "+",
            "Lcom/facebook/react/views/imagehelper/ImageSource;",
            ">;DZ)",
            "Lcom/facebook/react/views/imagehelper/MultiSourceHelper$MultiSourceResult;"
        }
    .end annotation

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p2}, Ljava/util/List;->isEmpty()Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    new-instance p0, Lcom/facebook/react/views/imagehelper/MultiSourceHelper$MultiSourceResult;

    .line 11
    .line 12
    const/4 p4, 0x4

    .line 13
    const/4 p5, 0x0

    .line 14
    const/4 p1, 0x0

    .line 15
    const/4 p2, 0x0

    .line 16
    const/4 p3, 0x0

    .line 17
    invoke-direct/range {p0 .. p5}, Lcom/facebook/react/views/imagehelper/MultiSourceHelper$MultiSourceResult;-><init>(Lcom/facebook/react/views/imagehelper/ImageSource;Lcom/facebook/react/views/imagehelper/ImageSource;Ljava/util/List;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 18
    .line 19
    .line 20
    return-object p0

    .line 21
    :cond_0
    invoke-interface {p2}, Ljava/util/List;->size()I

    .line 22
    .line 23
    .line 24
    move-result v0

    .line 25
    const/4 v1, 0x1

    .line 26
    if-ne v0, v1, :cond_1

    .line 27
    .line 28
    new-instance p0, Lcom/facebook/react/views/imagehelper/MultiSourceHelper$MultiSourceResult;

    .line 29
    .line 30
    const/4 p1, 0x0

    .line 31
    invoke-interface {p2, p1}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object p1

    .line 35
    check-cast p1, Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 36
    .line 37
    const/4 p4, 0x4

    .line 38
    const/4 p5, 0x0

    .line 39
    const/4 p2, 0x0

    .line 40
    const/4 p3, 0x0

    .line 41
    invoke-direct/range {p0 .. p5}, Lcom/facebook/react/views/imagehelper/MultiSourceHelper$MultiSourceResult;-><init>(Lcom/facebook/react/views/imagehelper/ImageSource;Lcom/facebook/react/views/imagehelper/ImageSource;Ljava/util/List;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 42
    .line 43
    .line 44
    return-object p0

    .line 45
    :cond_1
    if-lez p0, :cond_6

    .line 46
    .line 47
    if-lez p1, :cond_6

    .line 48
    .line 49
    sget-object v0, Lwc1;->q:Lwc1;

    .line 50
    .line 51
    const-string v1, "ImagePipelineFactory was not initialized!"

    .line 52
    .line 53
    invoke-static {v0, v1}, Llv3;->e(Ljava/lang/Object;Ljava/lang/String;)V

    .line 54
    .line 55
    .line 56
    invoke-virtual {v0}, Lwc1;->c()Ltc1;

    .line 57
    .line 58
    .line 59
    move-result-object v0

    .line 60
    sget-object v1, Lcom/facebook/react/views/imagehelper/MultiSourceHelper;->INSTANCE:Lcom/facebook/react/views/imagehelper/MultiSourceHelper;

    .line 61
    .line 62
    move v2, p0

    .line 63
    move v3, p1

    .line 64
    move-object v4, p2

    .line 65
    move-wide v5, p3

    .line 66
    invoke-direct/range {v1 .. v6}, Lcom/facebook/react/views/imagehelper/MultiSourceHelper;->findBestSourceForSize(IILjava/util/List;D)Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 67
    .line 68
    .line 69
    move-result-object p1

    .line 70
    new-instance v7, Lst1;

    .line 71
    .line 72
    invoke-direct {v7, v0, p5}, Lst1;-><init>(Ltc1;Z)V

    .line 73
    .line 74
    .line 75
    invoke-direct/range {v1 .. v7}, Lcom/facebook/react/views/imagehelper/MultiSourceHelper;->findBestCachedSourceForSize(IILjava/util/List;DLkotlin/jvm/functions/Function1;)Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 76
    .line 77
    .line 78
    move-result-object v8

    .line 79
    const/4 p0, 0x0

    .line 80
    if-eqz v8, :cond_2

    .line 81
    .line 82
    invoke-virtual {v8}, Lcom/facebook/react/views/imagehelper/ImageSource;->getSource()Ljava/lang/String;

    .line 83
    .line 84
    .line 85
    move-result-object p2

    .line 86
    goto :goto_0

    .line 87
    :cond_2
    move-object p2, p0

    .line 88
    :goto_0
    if-eqz p1, :cond_3

    .line 89
    .line 90
    invoke-virtual {p1}, Lcom/facebook/react/views/imagehelper/ImageSource;->getSource()Ljava/lang/String;

    .line 91
    .line 92
    .line 93
    move-result-object p3

    .line 94
    goto :goto_1

    .line 95
    :cond_3
    move-object p3, p0

    .line 96
    :goto_1
    invoke-static {p2, p3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 97
    .line 98
    .line 99
    move-result p2

    .line 100
    if-nez p2, :cond_4

    .line 101
    .line 102
    move-object p2, v8

    .line 103
    goto :goto_2

    .line 104
    :cond_4
    move-object p2, p0

    .line 105
    :goto_2
    if-eqz p5, :cond_5

    .line 106
    .line 107
    new-instance p0, Lcom/facebook/react/views/imagehelper/MultiSourceHelper$MultiSourceResult;

    .line 108
    .line 109
    const/4 p4, 0x4

    .line 110
    const/4 p5, 0x0

    .line 111
    const/4 p3, 0x0

    .line 112
    invoke-direct/range {p0 .. p5}, Lcom/facebook/react/views/imagehelper/MultiSourceHelper$MultiSourceResult;-><init>(Lcom/facebook/react/views/imagehelper/ImageSource;Lcom/facebook/react/views/imagehelper/ImageSource;Ljava/util/List;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 113
    .line 114
    .line 115
    return-object p0

    .line 116
    :cond_5
    new-instance p0, Lcom/facebook/react/views/imagehelper/MultiSourceHelper$MultiSourceResult;

    .line 117
    .line 118
    move-object v7, p1

    .line 119
    invoke-virtual/range {v1 .. v8}, Lcom/facebook/react/views/imagehelper/MultiSourceHelper;->findDiskCacheProbeSources$ReactAndroid(IILjava/util/List;DLcom/facebook/react/views/imagehelper/ImageSource;Lcom/facebook/react/views/imagehelper/ImageSource;)Ljava/util/List;

    .line 120
    .line 121
    .line 122
    move-result-object p1

    .line 123
    invoke-direct {p0, v7, p2, p1}, Lcom/facebook/react/views/imagehelper/MultiSourceHelper$MultiSourceResult;-><init>(Lcom/facebook/react/views/imagehelper/ImageSource;Lcom/facebook/react/views/imagehelper/ImageSource;Ljava/util/List;)V

    .line 124
    .line 125
    .line 126
    return-object p0

    .line 127
    :cond_6
    new-instance v0, Lcom/facebook/react/views/imagehelper/MultiSourceHelper$MultiSourceResult;

    .line 128
    .line 129
    const/4 v4, 0x4

    .line 130
    const/4 v5, 0x0

    .line 131
    const/4 v1, 0x0

    .line 132
    const/4 v2, 0x0

    .line 133
    const/4 v3, 0x0

    .line 134
    invoke-direct/range {v0 .. v5}, Lcom/facebook/react/views/imagehelper/MultiSourceHelper$MultiSourceResult;-><init>(Lcom/facebook/react/views/imagehelper/ImageSource;Lcom/facebook/react/views/imagehelper/ImageSource;Ljava/util/List;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 135
    .line 136
    .line 137
    return-object v0
.end method

.method private static final getBestSourceForSize$lambda$0(Ltc1;ZLcom/facebook/react/views/imagehelper/ImageSource;)Z
    .locals 4

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Lcom/facebook/react/views/imagehelper/ImageSource;->getUri()Landroid/net/Uri;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    const/4 v1, 0x0

    .line 12
    if-nez v0, :cond_0

    .line 13
    .line 14
    move v0, v1

    .line 15
    goto :goto_0

    .line 16
    :cond_0
    new-instance v2, Lb70;

    .line 17
    .line 18
    const/16 v3, 0xf

    .line 19
    .line 20
    invoke-direct {v2, v0, v3}, Lb70;-><init>(Ljava/lang/Object;B)V

    .line 21
    .line 22
    .line 23
    iget-object v0, p0, Ltc1;->e:Ljq1;

    .line 24
    .line 25
    invoke-interface {v0, v2}, Ljq1;->m(Lb70;)Z

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    :goto_0
    if-nez v0, :cond_2

    .line 30
    .line 31
    if-eqz p1, :cond_1

    .line 32
    .line 33
    invoke-virtual {p2}, Lcom/facebook/react/views/imagehelper/ImageSource;->getUri()Landroid/net/Uri;

    .line 34
    .line 35
    .line 36
    move-result-object p1

    .line 37
    sget-object p2, Ljd1;->W:Ljd1;

    .line 38
    .line 39
    invoke-virtual {p0, p1, p2}, Ltc1;->d(Landroid/net/Uri;Ljd1;)Z

    .line 40
    .line 41
    .line 42
    move-result p2

    .line 43
    if-nez p2, :cond_2

    .line 44
    .line 45
    sget-object p2, Ljd1;->X:Ljd1;

    .line 46
    .line 47
    invoke-virtual {p0, p1, p2}, Ltc1;->d(Landroid/net/Uri;Ljd1;)Z

    .line 48
    .line 49
    .line 50
    move-result p2

    .line 51
    if-nez p2, :cond_2

    .line 52
    .line 53
    sget-object p2, Ljd1;->Y:Ljd1;

    .line 54
    .line 55
    invoke-virtual {p0, p1, p2}, Ltc1;->d(Landroid/net/Uri;Ljd1;)Z

    .line 56
    .line 57
    .line 58
    move-result p0

    .line 59
    if-nez p0, :cond_2

    .line 60
    .line 61
    :cond_1
    return v1

    .line 62
    :cond_2
    const/4 p0, 0x1

    .line 63
    return p0
.end method


# virtual methods
.method public final findDiskCacheProbeSources$ReactAndroid(IILjava/util/List;DLcom/facebook/react/views/imagehelper/ImageSource;Lcom/facebook/react/views/imagehelper/ImageSource;)Ljava/util/List;
    .locals 7
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(II",
            "Ljava/util/List<",
            "+",
            "Lcom/facebook/react/views/imagehelper/ImageSource;",
            ">;D",
            "Lcom/facebook/react/views/imagehelper/ImageSource;",
            "Lcom/facebook/react/views/imagehelper/ImageSource;",
            ")",
            "Ljava/util/List<",
            "Lcom/facebook/react/views/imagehelper/ImageSource;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    mul-int/2addr p1, p2

    .line 5
    int-to-double p0, p1

    .line 6
    mul-double/2addr p0, p4

    .line 7
    const-wide/high16 p4, 0x3ff0000000000000L    # 1.0

    .line 8
    .line 9
    const/4 p2, 0x0

    .line 10
    if-eqz p7, :cond_0

    .line 11
    .line 12
    invoke-virtual {p7}, Lcom/facebook/react/views/imagehelper/ImageSource;->getSize()D

    .line 13
    .line 14
    .line 15
    move-result-wide v0

    .line 16
    div-double/2addr v0, p0

    .line 17
    sub-double v0, p4, v0

    .line 18
    .line 19
    invoke-static {v0, v1}, Ljava/lang/Math;->abs(D)D

    .line 20
    .line 21
    .line 22
    move-result-wide v0

    .line 23
    invoke-static {v0, v1}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    goto :goto_0

    .line 28
    :cond_0
    move-object v0, p2

    .line 29
    :goto_0
    new-instance v1, Ljava/util/ArrayList;

    .line 30
    .line 31
    invoke-interface {p3}, Ljava/util/List;->size()I

    .line 32
    .line 33
    .line 34
    move-result v2

    .line 35
    invoke-direct {v1, v2}, Ljava/util/ArrayList;-><init>(I)V

    .line 36
    .line 37
    .line 38
    invoke-interface {p3}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 39
    .line 40
    .line 41
    move-result-object p3

    .line 42
    :cond_1
    :goto_1
    invoke-interface {p3}, Ljava/util/Iterator;->hasNext()Z

    .line 43
    .line 44
    .line 45
    move-result v2

    .line 46
    if-eqz v2, :cond_5

    .line 47
    .line 48
    invoke-interface {p3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 49
    .line 50
    .line 51
    move-result-object v2

    .line 52
    check-cast v2, Lcom/facebook/react/views/imagehelper/ImageSource;

    .line 53
    .line 54
    invoke-virtual {v2}, Lcom/facebook/react/views/imagehelper/ImageSource;->getSize()D

    .line 55
    .line 56
    .line 57
    move-result-wide v3

    .line 58
    div-double/2addr v3, p0

    .line 59
    sub-double v3, p4, v3

    .line 60
    .line 61
    invoke-static {v3, v4}, Ljava/lang/Math;->abs(D)D

    .line 62
    .line 63
    .line 64
    move-result-wide v3

    .line 65
    invoke-virtual {v2}, Lcom/facebook/react/views/imagehelper/ImageSource;->getCacheControl()Lcom/facebook/react/modules/fresco/ImageCacheControl;

    .line 66
    .line 67
    .line 68
    move-result-object v5

    .line 69
    sget-object v6, Lcom/facebook/react/modules/fresco/ImageCacheControl;->RELOAD:Lcom/facebook/react/modules/fresco/ImageCacheControl;

    .line 70
    .line 71
    if-eq v5, v6, :cond_1

    .line 72
    .line 73
    invoke-virtual {v2}, Lcom/facebook/react/views/imagehelper/ImageSource;->getSource()Ljava/lang/String;

    .line 74
    .line 75
    .line 76
    move-result-object v5

    .line 77
    if-eqz p6, :cond_2

    .line 78
    .line 79
    invoke-virtual {p6}, Lcom/facebook/react/views/imagehelper/ImageSource;->getSource()Ljava/lang/String;

    .line 80
    .line 81
    .line 82
    move-result-object v6

    .line 83
    goto :goto_2

    .line 84
    :cond_2
    move-object v6, p2

    .line 85
    :goto_2
    invoke-static {v5, v6}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 86
    .line 87
    .line 88
    move-result v5

    .line 89
    if-nez v5, :cond_1

    .line 90
    .line 91
    invoke-virtual {v2}, Lcom/facebook/react/views/imagehelper/ImageSource;->getSource()Ljava/lang/String;

    .line 92
    .line 93
    .line 94
    move-result-object v5

    .line 95
    if-eqz p7, :cond_3

    .line 96
    .line 97
    invoke-virtual {p7}, Lcom/facebook/react/views/imagehelper/ImageSource;->getSource()Ljava/lang/String;

    .line 98
    .line 99
    .line 100
    move-result-object v6

    .line 101
    goto :goto_3

    .line 102
    :cond_3
    move-object v6, p2

    .line 103
    :goto_3
    invoke-static {v5, v6}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 104
    .line 105
    .line 106
    move-result v5

    .line 107
    if-nez v5, :cond_4

    .line 108
    .line 109
    if-eqz v0, :cond_4

    .line 110
    .line 111
    invoke-virtual {v0}, Ljava/lang/Double;->doubleValue()D

    .line 112
    .line 113
    .line 114
    move-result-wide v5

    .line 115
    cmpg-double v3, v3, v5

    .line 116
    .line 117
    if-gez v3, :cond_1

    .line 118
    .line 119
    :cond_4
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 120
    .line 121
    .line 122
    goto :goto_1

    .line 123
    :cond_5
    invoke-interface {v1}, Ljava/util/List;->size()I

    .line 124
    .line 125
    .line 126
    move-result p2

    .line 127
    const/4 p3, 0x1

    .line 128
    if-le p2, p3, :cond_6

    .line 129
    .line 130
    new-instance p2, Lcom/facebook/react/views/imagehelper/MultiSourceHelper$findDiskCacheProbeSources$$inlined$sortBy$1;

    .line 131
    .line 132
    invoke-direct {p2, p0, p1}, Lcom/facebook/react/views/imagehelper/MultiSourceHelper$findDiskCacheProbeSources$$inlined$sortBy$1;-><init>(D)V

    .line 133
    .line 134
    .line 135
    invoke-static {v1, p2}, Lu20;->n(Ljava/util/List;Ljava/util/Comparator;)V

    .line 136
    .line 137
    .line 138
    :cond_6
    return-object v1
.end method
