.class public final Lcom/facebook/react/animated/InterpolationAnimatedNode$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/animated/InterpolationAnimatedNode;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Companion"
.end annotation


# direct methods
.method private constructor <init>()V
    .locals 0

    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/animated/InterpolationAnimatedNode$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$fromDoubleArray(Lcom/facebook/react/animated/InterpolationAnimatedNode$Companion;Lcom/facebook/react/bridge/ReadableArray;)[D
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/animated/InterpolationAnimatedNode$Companion;->fromDoubleArray(Lcom/facebook/react/bridge/ReadableArray;)[D

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$fromIntArray(Lcom/facebook/react/animated/InterpolationAnimatedNode$Companion;Lcom/facebook/react/bridge/ReadableArray;)[I
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/animated/InterpolationAnimatedNode$Companion;->fromIntArray(Lcom/facebook/react/bridge/ReadableArray;)[I

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$fromStringPattern(Lcom/facebook/react/animated/InterpolationAnimatedNode$Companion;Lcom/facebook/react/bridge/ReadableArray;)[[D
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/animated/InterpolationAnimatedNode$Companion;->fromStringPattern(Lcom/facebook/react/bridge/ReadableArray;)[[D

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final findRangeIndex(D[D)I
    .locals 3

    .line 1
    const/4 p0, 0x1

    .line 2
    move v0, p0

    .line 3
    :goto_0
    array-length v1, p3

    .line 4
    sub-int/2addr v1, p0

    .line 5
    if-ge v0, v1, :cond_0

    .line 6
    .line 7
    aget-wide v1, p3, v0

    .line 8
    .line 9
    cmpl-double v1, v1, p1

    .line 10
    .line 11
    if-gez v1, :cond_0

    .line 12
    .line 13
    add-int/lit8 v0, v0, 0x1

    .line 14
    .line 15
    goto :goto_0

    .line 16
    :cond_0
    sub-int/2addr v0, p0

    .line 17
    return v0
.end method

.method private final fromDoubleArray(Lcom/facebook/react/bridge/ReadableArray;)[D
    .locals 4

    .line 1
    const/4 p0, 0x0

    .line 2
    if-eqz p1, :cond_1

    .line 3
    .line 4
    invoke-interface {p1}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    new-array v1, v0, [D

    .line 9
    .line 10
    :goto_0
    if-ge p0, v0, :cond_0

    .line 11
    .line 12
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/ReadableArray;->getDouble(I)D

    .line 13
    .line 14
    .line 15
    move-result-wide v2

    .line 16
    aput-wide v2, v1, p0

    .line 17
    .line 18
    add-int/lit8 p0, p0, 0x1

    .line 19
    .line 20
    goto :goto_0

    .line 21
    :cond_0
    return-object v1

    .line 22
    :cond_1
    new-array p0, p0, [D

    .line 23
    .line 24
    return-object p0
.end method

.method private final fromIntArray(Lcom/facebook/react/bridge/ReadableArray;)[I
    .locals 3

    .line 1
    const/4 p0, 0x0

    .line 2
    if-eqz p1, :cond_1

    .line 3
    .line 4
    invoke-interface {p1}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    new-array v1, v0, [I

    .line 9
    .line 10
    :goto_0
    if-ge p0, v0, :cond_0

    .line 11
    .line 12
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/ReadableArray;->getInt(I)I

    .line 13
    .line 14
    .line 15
    move-result v2

    .line 16
    aput v2, v1, p0

    .line 17
    .line 18
    add-int/lit8 p0, p0, 0x1

    .line 19
    .line 20
    goto :goto_0

    .line 21
    :cond_0
    return-object v1

    .line 22
    :cond_1
    new-array p0, p0, [I

    .line 23
    .line 24
    return-object p0
.end method

.method private final fromStringPattern(Lcom/facebook/react/bridge/ReadableArray;)[[D
    .locals 11

    .line 1
    invoke-interface {p1}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    new-array v0, p0, [[D

    .line 6
    .line 7
    invoke-static {}, Lcom/facebook/react/animated/InterpolationAnimatedNode;->access$getNumericPattern$cp()Ljava/util/regex/Pattern;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    const/4 v2, 0x0

    .line 12
    invoke-interface {p1, v2}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object v3

    .line 16
    const-string v4, ""

    .line 17
    .line 18
    if-nez v3, :cond_0

    .line 19
    .line 20
    move-object v3, v4

    .line 21
    :cond_0
    invoke-virtual {v1, v3}, Ljava/util/regex/Pattern;->matcher(Ljava/lang/CharSequence;)Ljava/util/regex/Matcher;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    new-instance v3, Ljava/util/ArrayList;

    .line 26
    .line 27
    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 28
    .line 29
    .line 30
    :goto_0
    invoke-virtual {v1}, Ljava/util/regex/Matcher;->find()Z

    .line 31
    .line 32
    .line 33
    move-result v5

    .line 34
    if-eqz v5, :cond_1

    .line 35
    .line 36
    invoke-virtual {v1}, Ljava/util/regex/Matcher;->group()Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object v5

    .line 40
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 41
    .line 42
    .line 43
    invoke-static {v5}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 44
    .line 45
    .line 46
    move-result-wide v5

    .line 47
    invoke-static {v5, v6}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 48
    .line 49
    .line 50
    move-result-object v5

    .line 51
    invoke-interface {v3, v5}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 52
    .line 53
    .line 54
    goto :goto_0

    .line 55
    :cond_1
    invoke-interface {v3}, Ljava/util/List;->size()I

    .line 56
    .line 57
    .line 58
    move-result v1

    .line 59
    new-array v5, v1, [D

    .line 60
    .line 61
    invoke-interface {v3}, Ljava/util/Collection;->size()I

    .line 62
    .line 63
    .line 64
    move-result v6

    .line 65
    move v7, v2

    .line 66
    :goto_1
    if-ge v7, v6, :cond_2

    .line 67
    .line 68
    invoke-interface {v3, v7}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 69
    .line 70
    .line 71
    move-result-object v8

    .line 72
    check-cast v8, Ljava/lang/Number;

    .line 73
    .line 74
    invoke-virtual {v8}, Ljava/lang/Number;->doubleValue()D

    .line 75
    .line 76
    .line 77
    move-result-wide v8

    .line 78
    aput-wide v8, v5, v7

    .line 79
    .line 80
    add-int/lit8 v7, v7, 0x1

    .line 81
    .line 82
    goto :goto_1

    .line 83
    :cond_2
    aput-object v5, v0, v2

    .line 84
    .line 85
    const/4 v3, 0x1

    .line 86
    :goto_2
    if-ge v3, p0, :cond_5

    .line 87
    .line 88
    new-array v5, v1, [D

    .line 89
    .line 90
    invoke-static {}, Lcom/facebook/react/animated/InterpolationAnimatedNode;->access$getNumericPattern$cp()Ljava/util/regex/Pattern;

    .line 91
    .line 92
    .line 93
    move-result-object v6

    .line 94
    invoke-interface {p1, v3}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    .line 95
    .line 96
    .line 97
    move-result-object v7

    .line 98
    if-nez v7, :cond_3

    .line 99
    .line 100
    move-object v7, v4

    .line 101
    :cond_3
    invoke-virtual {v6, v7}, Ljava/util/regex/Pattern;->matcher(Ljava/lang/CharSequence;)Ljava/util/regex/Matcher;

    .line 102
    .line 103
    .line 104
    move-result-object v6

    .line 105
    move v7, v2

    .line 106
    :goto_3
    invoke-virtual {v6}, Ljava/util/regex/Matcher;->find()Z

    .line 107
    .line 108
    .line 109
    move-result v8

    .line 110
    if-eqz v8, :cond_4

    .line 111
    .line 112
    if-ge v7, v1, :cond_4

    .line 113
    .line 114
    add-int/lit8 v8, v7, 0x1

    .line 115
    .line 116
    invoke-virtual {v6}, Ljava/util/regex/Matcher;->group()Ljava/lang/String;

    .line 117
    .line 118
    .line 119
    move-result-object v9

    .line 120
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 121
    .line 122
    .line 123
    invoke-static {v9}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 124
    .line 125
    .line 126
    move-result-wide v9

    .line 127
    aput-wide v9, v5, v7

    .line 128
    .line 129
    move v7, v8

    .line 130
    goto :goto_3

    .line 131
    :cond_4
    aput-object v5, v0, v3

    .line 132
    .line 133
    add-int/lit8 v3, v3, 0x1

    .line 134
    .line 135
    goto :goto_2

    .line 136
    :cond_5
    return-object v0
.end method


# virtual methods
.method public final interpolate(DDDDDLjava/lang/String;Ljava/lang/String;)D
    .locals 13

    .line 1
    move-object/from16 p0, p11

    .line 2
    .line 3
    move-object/from16 v0, p12

    .line 4
    .line 5
    cmpg-double v1, p1, p3

    .line 6
    .line 7
    const-wide/16 v2, 0x0

    .line 8
    .line 9
    const-string v4, "Invalid extrapolation type "

    .line 10
    .line 11
    const-string v5, "extend"

    .line 12
    .line 13
    const-string v6, "identity"

    .line 14
    .line 15
    const-string v7, "clamp"

    .line 16
    .line 17
    const v8, 0x5a5a8bb

    .line 18
    .line 19
    .line 20
    const v9, -0x8178f42

    .line 21
    .line 22
    .line 23
    const v10, -0x4cd540e6

    .line 24
    .line 25
    .line 26
    if-gez v1, :cond_3

    .line 27
    .line 28
    if-eqz p0, :cond_2

    .line 29
    .line 30
    invoke-virtual {p0}, Ljava/lang/String;->hashCode()I

    .line 31
    .line 32
    .line 33
    move-result v11

    .line 34
    if-eq v11, v10, :cond_1

    .line 35
    .line 36
    if-eq v11, v9, :cond_0

    .line 37
    .line 38
    if-ne v11, v8, :cond_2

    .line 39
    .line 40
    invoke-virtual {p0, v7}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 41
    .line 42
    .line 43
    move-result v11

    .line 44
    if-eqz v11, :cond_2

    .line 45
    .line 46
    move-wide/from16 v11, p3

    .line 47
    .line 48
    goto :goto_0

    .line 49
    :cond_0
    invoke-virtual {p0, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 50
    .line 51
    .line 52
    move-result v0

    .line 53
    if-eqz v0, :cond_2

    .line 54
    .line 55
    return-wide p1

    .line 56
    :cond_1
    invoke-virtual {p0, v5}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 57
    .line 58
    .line 59
    move-result v11

    .line 60
    if-nez v11, :cond_3

    .line 61
    .line 62
    :cond_2
    const-string v0, "for left extrapolation"

    .line 63
    .line 64
    invoke-static {v4, p0, v0}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object p0

    .line 68
    invoke-static {p0}, Lp42;->f(Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    return-wide v2

    .line 72
    :cond_3
    move-wide v11, p1

    .line 73
    :goto_0
    cmpl-double p0, v11, p5

    .line 74
    .line 75
    if-lez p0, :cond_7

    .line 76
    .line 77
    if-eqz v0, :cond_6

    .line 78
    .line 79
    invoke-virtual {v0}, Ljava/lang/String;->hashCode()I

    .line 80
    .line 81
    .line 82
    move-result p0

    .line 83
    if-eq p0, v10, :cond_5

    .line 84
    .line 85
    if-eq p0, v9, :cond_4

    .line 86
    .line 87
    if-ne p0, v8, :cond_6

    .line 88
    .line 89
    invoke-virtual {v0, v7}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 90
    .line 91
    .line 92
    move-result p0

    .line 93
    if-eqz p0, :cond_6

    .line 94
    .line 95
    move-wide/from16 v11, p5

    .line 96
    .line 97
    goto :goto_1

    .line 98
    :cond_4
    invoke-virtual {v0, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 99
    .line 100
    .line 101
    move-result p0

    .line 102
    if-eqz p0, :cond_6

    .line 103
    .line 104
    return-wide v11

    .line 105
    :cond_5
    invoke-virtual {v0, v5}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 106
    .line 107
    .line 108
    move-result p0

    .line 109
    if-nez p0, :cond_7

    .line 110
    .line 111
    :cond_6
    const-string p0, "for right extrapolation"

    .line 112
    .line 113
    invoke-static {v4, v0, p0}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 114
    .line 115
    .line 116
    move-result-object p0

    .line 117
    invoke-static {p0}, Lp42;->f(Ljava/lang/String;)V

    .line 118
    .line 119
    .line 120
    return-wide v2

    .line 121
    :cond_7
    :goto_1
    cmpg-double p0, p7, p9

    .line 122
    .line 123
    if-nez p0, :cond_8

    .line 124
    .line 125
    return-wide p7

    .line 126
    :cond_8
    cmpg-double p0, p3, p5

    .line 127
    .line 128
    if-nez p0, :cond_a

    .line 129
    .line 130
    if-gtz v1, :cond_9

    .line 131
    .line 132
    return-wide p7

    .line 133
    :cond_9
    return-wide p9

    .line 134
    :cond_a
    sub-double v0, p9, p7

    .line 135
    .line 136
    sub-double v11, v11, p3

    .line 137
    .line 138
    mul-double/2addr v11, v0

    .line 139
    sub-double v0, p5, p3

    .line 140
    .line 141
    div-double/2addr v11, v0

    .line 142
    add-double v11, v11, p7

    .line 143
    .line 144
    return-wide v11
.end method

.method public final interpolate(D[D[DLjava/lang/String;Ljava/lang/String;)D
    .locals 14

    invoke-virtual/range {p3 .. p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual/range {p4 .. p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 145
    invoke-direct/range {p0 .. p3}, Lcom/facebook/react/animated/InterpolationAnimatedNode$Companion;->findRangeIndex(D[D)I

    move-result v0

    .line 146
    aget-wide v4, p3, v0

    add-int/lit8 v1, v0, 0x1

    .line 147
    aget-wide v6, p3, v1

    .line 148
    aget-wide v8, p4, v0

    .line 149
    aget-wide v10, p4, v1

    move-object v1, p0

    move-wide v2, p1

    move-object/from16 v12, p5

    move-object/from16 v13, p6

    .line 150
    invoke-virtual/range {v1 .. v13}, Lcom/facebook/react/animated/InterpolationAnimatedNode$Companion;->interpolate(DDDDDLjava/lang/String;Ljava/lang/String;)D

    move-result-wide v0

    return-wide v0
.end method

.method public final interpolateColor(D[D[I)I
    .locals 6

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0, p1, p2, p3}, Lcom/facebook/react/animated/InterpolationAnimatedNode$Companion;->findRangeIndex(D[D)I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    aget v0, p4, p0

    .line 12
    .line 13
    add-int/lit8 v1, p0, 0x1

    .line 14
    .line 15
    aget p4, p4, v1

    .line 16
    .line 17
    if-eq v0, p4, :cond_0

    .line 18
    .line 19
    aget-wide v2, p3, p0

    .line 20
    .line 21
    aget-wide v4, p3, v1

    .line 22
    .line 23
    cmpg-double p0, v2, v4

    .line 24
    .line 25
    if-nez p0, :cond_2

    .line 26
    .line 27
    cmpg-double p0, p1, v2

    .line 28
    .line 29
    if-gtz p0, :cond_1

    .line 30
    .line 31
    :cond_0
    return v0

    .line 32
    :cond_1
    return p4

    .line 33
    :cond_2
    sub-double/2addr p1, v2

    .line 34
    sub-double/2addr v4, v2

    .line 35
    div-double/2addr p1, v4

    .line 36
    double-to-float p0, p1

    .line 37
    invoke-static {v0, p4, p0}, Lc30;->b(IIF)I

    .line 38
    .line 39
    .line 40
    move-result p0

    .line 41
    return p0
.end method

.method public final interpolateString(Ljava/lang/String;D[D[[DLjava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    .locals 22

    .line 1
    move-object/from16 v0, p4

    .line 2
    .line 3
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    invoke-virtual/range {p5 .. p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    move-object/from16 v1, p0

    .line 13
    .line 14
    move-wide/from16 v2, p2

    .line 15
    .line 16
    invoke-direct {v1, v2, v3, v0}, Lcom/facebook/react/animated/InterpolationAnimatedNode$Companion;->findRangeIndex(D[D)I

    .line 17
    .line 18
    .line 19
    move-result v14

    .line 20
    new-instance v15, Ljava/lang/StringBuffer;

    .line 21
    .line 22
    invoke-virtual/range {p1 .. p1}, Ljava/lang/String;->length()I

    .line 23
    .line 24
    .line 25
    move-result v4

    .line 26
    invoke-direct {v15, v4}, Ljava/lang/StringBuffer;-><init>(I)V

    .line 27
    .line 28
    .line 29
    invoke-static {}, Lcom/facebook/react/animated/InterpolationAnimatedNode;->access$getNumericPattern$cp()Ljava/util/regex/Pattern;

    .line 30
    .line 31
    .line 32
    move-result-object v4

    .line 33
    move-object/from16 v5, p1

    .line 34
    .line 35
    invoke-virtual {v4, v5}, Ljava/util/regex/Pattern;->matcher(Ljava/lang/CharSequence;)Ljava/util/regex/Matcher;

    .line 36
    .line 37
    .line 38
    move-result-object v4

    .line 39
    const/4 v5, 0x0

    .line 40
    :goto_0
    invoke-virtual {v4}, Ljava/util/regex/Matcher;->find()Z

    .line 41
    .line 42
    .line 43
    move-result v6

    .line 44
    if-eqz v6, :cond_1

    .line 45
    .line 46
    aget-object v6, p5, v14

    .line 47
    .line 48
    array-length v7, v6

    .line 49
    if-ge v5, v7, :cond_1

    .line 50
    .line 51
    aget-wide v7, v0, v14

    .line 52
    .line 53
    add-int/lit8 v9, v14, 0x1

    .line 54
    .line 55
    aget-wide v10, v0, v9

    .line 56
    .line 57
    aget-wide v12, v6, v5

    .line 58
    .line 59
    aget-object v6, p5, v9

    .line 60
    .line 61
    aget-wide v16, v6, v5

    .line 62
    .line 63
    move-object v0, v4

    .line 64
    move-wide/from16 v18, v12

    .line 65
    .line 66
    move-object/from16 v12, p6

    .line 67
    .line 68
    move-object/from16 v13, p7

    .line 69
    .line 70
    move-wide/from16 v20, v16

    .line 71
    .line 72
    move/from16 v16, v5

    .line 73
    .line 74
    move-wide v4, v7

    .line 75
    move-wide v6, v10

    .line 76
    move-wide/from16 v8, v18

    .line 77
    .line 78
    move-wide/from16 v10, v20

    .line 79
    .line 80
    invoke-virtual/range {v1 .. v13}, Lcom/facebook/react/animated/InterpolationAnimatedNode$Companion;->interpolate(DDDDDLjava/lang/String;Ljava/lang/String;)D

    .line 81
    .line 82
    .line 83
    move-result-wide v4

    .line 84
    double-to-int v1, v4

    .line 85
    int-to-double v2, v1

    .line 86
    cmpg-double v2, v2, v4

    .line 87
    .line 88
    if-nez v2, :cond_0

    .line 89
    .line 90
    invoke-static {v1}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 91
    .line 92
    .line 93
    move-result-object v1

    .line 94
    goto :goto_1

    .line 95
    :cond_0
    invoke-static {v4, v5}, Ljava/lang/String;->valueOf(D)Ljava/lang/String;

    .line 96
    .line 97
    .line 98
    move-result-object v1

    .line 99
    :goto_1
    invoke-virtual {v0, v15, v1}, Ljava/util/regex/Matcher;->appendReplacement(Ljava/lang/StringBuffer;Ljava/lang/String;)Ljava/util/regex/Matcher;

    .line 100
    .line 101
    .line 102
    add-int/lit8 v5, v16, 0x1

    .line 103
    .line 104
    move-object/from16 v1, p0

    .line 105
    .line 106
    move-wide/from16 v2, p2

    .line 107
    .line 108
    move-object v4, v0

    .line 109
    move-object/from16 v0, p4

    .line 110
    .line 111
    goto :goto_0

    .line 112
    :cond_1
    move-object v0, v4

    .line 113
    invoke-virtual {v0, v15}, Ljava/util/regex/Matcher;->appendTail(Ljava/lang/StringBuffer;)Ljava/lang/StringBuffer;

    .line 114
    .line 115
    .line 116
    invoke-virtual {v15}, Ljava/lang/StringBuffer;->toString()Ljava/lang/String;

    .line 117
    .line 118
    .line 119
    move-result-object v0

    .line 120
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 121
    .line 122
    .line 123
    return-object v0
.end method
