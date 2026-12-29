.class public final Lcom/facebook/react/uimanager/style/BorderRadiusStyle;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/uimanager/style/BorderRadiusStyle$WhenMappings;
    }
.end annotation


# instance fields
.field private bottomEnd:Lcom/facebook/react/uimanager/LengthPercentage;

.field private bottomLeft:Lcom/facebook/react/uimanager/LengthPercentage;

.field private bottomRight:Lcom/facebook/react/uimanager/LengthPercentage;

.field private bottomStart:Lcom/facebook/react/uimanager/LengthPercentage;

.field private endEnd:Lcom/facebook/react/uimanager/LengthPercentage;

.field private endStart:Lcom/facebook/react/uimanager/LengthPercentage;

.field private startEnd:Lcom/facebook/react/uimanager/LengthPercentage;

.field private startStart:Lcom/facebook/react/uimanager/LengthPercentage;

.field private topEnd:Lcom/facebook/react/uimanager/LengthPercentage;

.field private topLeft:Lcom/facebook/react/uimanager/LengthPercentage;

.field private topRight:Lcom/facebook/react/uimanager/LengthPercentage;

.field private topStart:Lcom/facebook/react/uimanager/LengthPercentage;

.field private uniform:Lcom/facebook/react/uimanager/LengthPercentage;


# direct methods
.method public constructor <init>()V
    .locals 16

    .line 148
    const/16 v14, 0x1fff

    const/4 v15, 0x0

    const/4 v1, 0x0

    const/4 v2, 0x0

    const/4 v3, 0x0

    const/4 v4, 0x0

    const/4 v5, 0x0

    const/4 v6, 0x0

    const/4 v7, 0x0

    const/4 v8, 0x0

    const/4 v9, 0x0

    const/4 v10, 0x0

    const/4 v11, 0x0

    const/4 v12, 0x0

    const/4 v13, 0x0

    move-object/from16 v0, p0

    invoke-direct/range {v0 .. v15}, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;-><init>(Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;)V
    .locals 0

    .line 134
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 135
    iput-object p1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->uniform:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 136
    iput-object p2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 137
    iput-object p3, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topRight:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 138
    iput-object p4, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 139
    iput-object p5, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomRight:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 140
    iput-object p6, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 141
    iput-object p7, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 142
    iput-object p8, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 143
    iput-object p9, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 144
    iput-object p10, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 145
    iput-object p11, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 146
    iput-object p12, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 147
    iput-object p13, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    return-void
.end method

.method public synthetic constructor <init>(Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 13

    .line 1
    move/from16 v0, p14

    .line 2
    .line 3
    and-int/lit8 v1, v0, 0x1

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    if-eqz v1, :cond_0

    .line 7
    .line 8
    move-object p1, v2

    .line 9
    :cond_0
    and-int/lit8 v1, v0, 0x2

    .line 10
    .line 11
    if-eqz v1, :cond_1

    .line 12
    .line 13
    move-object v1, v2

    .line 14
    goto :goto_0

    .line 15
    :cond_1
    move-object v1, p2

    .line 16
    :goto_0
    and-int/lit8 v3, v0, 0x4

    .line 17
    .line 18
    if-eqz v3, :cond_2

    .line 19
    .line 20
    move-object v3, v2

    .line 21
    goto :goto_1

    .line 22
    :cond_2
    move-object/from16 v3, p3

    .line 23
    .line 24
    :goto_1
    and-int/lit8 v4, v0, 0x8

    .line 25
    .line 26
    if-eqz v4, :cond_3

    .line 27
    .line 28
    move-object v4, v2

    .line 29
    goto :goto_2

    .line 30
    :cond_3
    move-object/from16 v4, p4

    .line 31
    .line 32
    :goto_2
    and-int/lit8 v5, v0, 0x10

    .line 33
    .line 34
    if-eqz v5, :cond_4

    .line 35
    .line 36
    move-object v5, v2

    .line 37
    goto :goto_3

    .line 38
    :cond_4
    move-object/from16 v5, p5

    .line 39
    .line 40
    :goto_3
    and-int/lit8 v6, v0, 0x20

    .line 41
    .line 42
    if-eqz v6, :cond_5

    .line 43
    .line 44
    move-object v6, v2

    .line 45
    goto :goto_4

    .line 46
    :cond_5
    move-object/from16 v6, p6

    .line 47
    .line 48
    :goto_4
    and-int/lit8 v7, v0, 0x40

    .line 49
    .line 50
    if-eqz v7, :cond_6

    .line 51
    .line 52
    move-object v7, v2

    .line 53
    goto :goto_5

    .line 54
    :cond_6
    move-object/from16 v7, p7

    .line 55
    .line 56
    :goto_5
    and-int/lit16 v8, v0, 0x80

    .line 57
    .line 58
    if-eqz v8, :cond_7

    .line 59
    .line 60
    move-object v8, v2

    .line 61
    goto :goto_6

    .line 62
    :cond_7
    move-object/from16 v8, p8

    .line 63
    .line 64
    :goto_6
    and-int/lit16 v9, v0, 0x100

    .line 65
    .line 66
    if-eqz v9, :cond_8

    .line 67
    .line 68
    move-object v9, v2

    .line 69
    goto :goto_7

    .line 70
    :cond_8
    move-object/from16 v9, p9

    .line 71
    .line 72
    :goto_7
    and-int/lit16 v10, v0, 0x200

    .line 73
    .line 74
    if-eqz v10, :cond_9

    .line 75
    .line 76
    move-object v10, v2

    .line 77
    goto :goto_8

    .line 78
    :cond_9
    move-object/from16 v10, p10

    .line 79
    .line 80
    :goto_8
    and-int/lit16 v11, v0, 0x400

    .line 81
    .line 82
    if-eqz v11, :cond_a

    .line 83
    .line 84
    move-object v11, v2

    .line 85
    goto :goto_9

    .line 86
    :cond_a
    move-object/from16 v11, p11

    .line 87
    .line 88
    :goto_9
    and-int/lit16 v12, v0, 0x800

    .line 89
    .line 90
    if-eqz v12, :cond_b

    .line 91
    .line 92
    move-object v12, v2

    .line 93
    goto :goto_a

    .line 94
    :cond_b
    move-object/from16 v12, p12

    .line 95
    .line 96
    :goto_a
    and-int/lit16 v0, v0, 0x1000

    .line 97
    .line 98
    if-eqz v0, :cond_c

    .line 99
    .line 100
    move-object/from16 p14, v2

    .line 101
    .line 102
    :goto_b
    move-object p2, p1

    .line 103
    move-object/from16 p3, v1

    .line 104
    .line 105
    move-object/from16 p4, v3

    .line 106
    .line 107
    move-object/from16 p5, v4

    .line 108
    .line 109
    move-object/from16 p6, v5

    .line 110
    .line 111
    move-object/from16 p7, v6

    .line 112
    .line 113
    move-object/from16 p8, v7

    .line 114
    .line 115
    move-object/from16 p9, v8

    .line 116
    .line 117
    move-object/from16 p10, v9

    .line 118
    .line 119
    move-object/from16 p11, v10

    .line 120
    .line 121
    move-object/from16 p12, v11

    .line 122
    .line 123
    move-object/from16 p13, v12

    .line 124
    .line 125
    move-object p1, p0

    .line 126
    goto :goto_c

    .line 127
    :cond_c
    move-object/from16 p14, p13

    .line 128
    .line 129
    goto :goto_b

    .line 130
    :goto_c
    invoke-direct/range {p1 .. p14}, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;-><init>(Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;)V

    .line 131
    .line 132
    .line 133
    return-void
.end method

.method public constructor <init>(Ljava/util/List;)V
    .locals 16
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "+",
            "Li12;",
            ">;)V"
        }
    .end annotation

    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    const/16 v14, 0x1fff

    const/4 v15, 0x0

    const/4 v1, 0x0

    const/4 v2, 0x0

    const/4 v3, 0x0

    const/4 v4, 0x0

    const/4 v5, 0x0

    const/4 v6, 0x0

    const/4 v7, 0x0

    const/4 v8, 0x0

    const/4 v9, 0x0

    const/4 v10, 0x0

    const/4 v11, 0x0

    const/4 v12, 0x0

    const/4 v13, 0x0

    move-object/from16 v0, p0

    .line 149
    invoke-direct/range {v0 .. v15}, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;-><init>(Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 150
    invoke-interface/range {p1 .. p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    move-result-object v0

    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    move-result v1

    if-eqz v1, :cond_0

    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v1

    check-cast v1, Li12;

    .line 151
    iget-object v2, v1, Li12;->W:Ljava/lang/Object;

    .line 152
    check-cast v2, Lcom/facebook/react/uimanager/style/BorderRadiusProp;

    .line 153
    iget-object v1, v1, Li12;->X:Ljava/lang/Object;

    .line 154
    check-cast v1, Lcom/facebook/react/uimanager/LengthPercentage;

    move-object/from16 v3, p0

    .line 155
    invoke-virtual {v3, v2, v1}, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->set(Lcom/facebook/react/uimanager/style/BorderRadiusProp;Lcom/facebook/react/uimanager/LengthPercentage;)V

    goto :goto_0

    :cond_0
    return-void
.end method

.method public static synthetic copy$default(Lcom/facebook/react/uimanager/style/BorderRadiusStyle;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;ILjava/lang/Object;)Lcom/facebook/react/uimanager/style/BorderRadiusStyle;
    .locals 12

    .line 1
    move/from16 v0, p14

    and-int/lit8 v1, v0, 0x1

    if-eqz v1, :cond_0

    iget-object p1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->uniform:Lcom/facebook/react/uimanager/LengthPercentage;

    :cond_0
    and-int/lit8 v1, v0, 0x2

    if-eqz v1, :cond_1

    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    goto :goto_0

    :cond_1
    move-object v1, p2

    :goto_0
    and-int/lit8 v2, v0, 0x4

    if-eqz v2, :cond_2

    iget-object v2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topRight:Lcom/facebook/react/uimanager/LengthPercentage;

    goto :goto_1

    :cond_2
    move-object v2, p3

    :goto_1
    and-int/lit8 v3, v0, 0x8

    if-eqz v3, :cond_3

    iget-object v3, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    goto :goto_2

    :cond_3
    move-object/from16 v3, p4

    :goto_2
    and-int/lit8 v4, v0, 0x10

    if-eqz v4, :cond_4

    iget-object v4, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomRight:Lcom/facebook/react/uimanager/LengthPercentage;

    goto :goto_3

    :cond_4
    move-object/from16 v4, p5

    :goto_3
    and-int/lit8 v5, v0, 0x20

    if-eqz v5, :cond_5

    iget-object v5, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topStart:Lcom/facebook/react/uimanager/LengthPercentage;

    goto :goto_4

    :cond_5
    move-object/from16 v5, p6

    :goto_4
    and-int/lit8 v6, v0, 0x40

    if-eqz v6, :cond_6

    iget-object v6, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    goto :goto_5

    :cond_6
    move-object/from16 v6, p7

    :goto_5
    and-int/lit16 v7, v0, 0x80

    if-eqz v7, :cond_7

    iget-object v7, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomStart:Lcom/facebook/react/uimanager/LengthPercentage;

    goto :goto_6

    :cond_7
    move-object/from16 v7, p8

    :goto_6
    and-int/lit16 v8, v0, 0x100

    if-eqz v8, :cond_8

    iget-object v8, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    goto :goto_7

    :cond_8
    move-object/from16 v8, p9

    :goto_7
    and-int/lit16 v9, v0, 0x200

    if-eqz v9, :cond_9

    iget-object v9, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startStart:Lcom/facebook/react/uimanager/LengthPercentage;

    goto :goto_8

    :cond_9
    move-object/from16 v9, p10

    :goto_8
    and-int/lit16 v10, v0, 0x400

    if-eqz v10, :cond_a

    iget-object v10, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    goto :goto_9

    :cond_a
    move-object/from16 v10, p11

    :goto_9
    and-int/lit16 v11, v0, 0x800

    if-eqz v11, :cond_b

    iget-object v11, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endStart:Lcom/facebook/react/uimanager/LengthPercentage;

    goto :goto_a

    :cond_b
    move-object/from16 v11, p12

    :goto_a
    and-int/lit16 v0, v0, 0x1000

    if-eqz v0, :cond_c

    iget-object v0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    move-object/from16 p15, v0

    :goto_b
    move-object p2, p0

    move-object p3, p1

    move-object/from16 p4, v1

    move-object/from16 p5, v2

    move-object/from16 p6, v3

    move-object/from16 p7, v4

    move-object/from16 p8, v5

    move-object/from16 p9, v6

    move-object/from16 p10, v7

    move-object/from16 p11, v8

    move-object/from16 p12, v9

    move-object/from16 p13, v10

    move-object/from16 p14, v11

    goto :goto_c

    :cond_c
    move-object/from16 p15, p13

    goto :goto_b

    :goto_c
    invoke-virtual/range {p2 .. p15}, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->copy(Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;)Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    move-result-object p0

    return-object p0
.end method

.method private final ensureNoOverlap(Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;FF)Lcom/facebook/react/uimanager/style/ComputedBorderRadius;
    .locals 6

    .line 1
    invoke-virtual {p1}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    invoke-virtual {p3}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    add-float/2addr v0, p0

    .line 10
    invoke-virtual {p1}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    invoke-virtual {p2}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    add-float/2addr v1, p0

    .line 19
    invoke-virtual {p2}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    invoke-virtual {p4}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 24
    .line 25
    .line 26
    move-result v2

    .line 27
    add-float/2addr v2, p0

    .line 28
    invoke-virtual {p3}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 29
    .line 30
    .line 31
    move-result p0

    .line 32
    invoke-virtual {p4}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 33
    .line 34
    .line 35
    move-result v3

    .line 36
    add-float/2addr v3, p0

    .line 37
    const/4 p0, 0x0

    .line 38
    cmpl-float v4, v0, p0

    .line 39
    .line 40
    const/high16 v5, 0x3f800000    # 1.0f

    .line 41
    .line 42
    if-lez v4, :cond_0

    .line 43
    .line 44
    div-float v0, p6, v0

    .line 45
    .line 46
    invoke-static {v0, v5}, Ljava/lang/Math;->min(FF)F

    .line 47
    .line 48
    .line 49
    move-result v0

    .line 50
    goto :goto_0

    .line 51
    :cond_0
    move v0, p0

    .line 52
    :goto_0
    cmpl-float v4, v1, p0

    .line 53
    .line 54
    if-lez v4, :cond_1

    .line 55
    .line 56
    div-float v1, p5, v1

    .line 57
    .line 58
    invoke-static {v1, v5}, Ljava/lang/Math;->min(FF)F

    .line 59
    .line 60
    .line 61
    move-result v1

    .line 62
    goto :goto_1

    .line 63
    :cond_1
    move v1, p0

    .line 64
    :goto_1
    cmpl-float v4, v2, p0

    .line 65
    .line 66
    if-lez v4, :cond_2

    .line 67
    .line 68
    div-float/2addr p6, v2

    .line 69
    invoke-static {p6, v5}, Ljava/lang/Math;->min(FF)F

    .line 70
    .line 71
    .line 72
    move-result p6

    .line 73
    goto :goto_2

    .line 74
    :cond_2
    move p6, p0

    .line 75
    :goto_2
    cmpl-float v2, v3, p0

    .line 76
    .line 77
    if-lez v2, :cond_3

    .line 78
    .line 79
    div-float/2addr p5, v3

    .line 80
    invoke-static {p5, v5}, Ljava/lang/Math;->min(FF)F

    .line 81
    .line 82
    .line 83
    move-result p0

    .line 84
    :cond_3
    new-instance p5, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 85
    .line 86
    new-instance v2, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 87
    .line 88
    invoke-virtual {p1}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 89
    .line 90
    .line 91
    move-result v3

    .line 92
    invoke-static {v1, v0}, Ljava/lang/Math;->min(FF)F

    .line 93
    .line 94
    .line 95
    move-result v4

    .line 96
    mul-float/2addr v4, v3

    .line 97
    invoke-virtual {p1}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 98
    .line 99
    .line 100
    move-result p1

    .line 101
    invoke-static {v1, v0}, Ljava/lang/Math;->min(FF)F

    .line 102
    .line 103
    .line 104
    move-result v3

    .line 105
    mul-float/2addr v3, p1

    .line 106
    invoke-direct {v2, v4, v3}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(FF)V

    .line 107
    .line 108
    .line 109
    new-instance p1, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 110
    .line 111
    invoke-virtual {p2}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 112
    .line 113
    .line 114
    move-result v3

    .line 115
    invoke-static {p6, v1}, Ljava/lang/Math;->min(FF)F

    .line 116
    .line 117
    .line 118
    move-result v4

    .line 119
    mul-float/2addr v4, v3

    .line 120
    invoke-virtual {p2}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 121
    .line 122
    .line 123
    move-result p2

    .line 124
    invoke-static {p6, v1}, Ljava/lang/Math;->min(FF)F

    .line 125
    .line 126
    .line 127
    move-result v1

    .line 128
    mul-float/2addr v1, p2

    .line 129
    invoke-direct {p1, v4, v1}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(FF)V

    .line 130
    .line 131
    .line 132
    new-instance p2, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 133
    .line 134
    invoke-virtual {p3}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 135
    .line 136
    .line 137
    move-result v1

    .line 138
    invoke-static {p0, v0}, Ljava/lang/Math;->min(FF)F

    .line 139
    .line 140
    .line 141
    move-result v3

    .line 142
    mul-float/2addr v3, v1

    .line 143
    invoke-virtual {p3}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 144
    .line 145
    .line 146
    move-result p3

    .line 147
    invoke-static {p0, v0}, Ljava/lang/Math;->min(FF)F

    .line 148
    .line 149
    .line 150
    move-result v0

    .line 151
    mul-float/2addr v0, p3

    .line 152
    invoke-direct {p2, v3, v0}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(FF)V

    .line 153
    .line 154
    .line 155
    new-instance p3, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 156
    .line 157
    invoke-virtual {p4}, Lcom/facebook/react/uimanager/style/CornerRadii;->getHorizontal()F

    .line 158
    .line 159
    .line 160
    move-result v0

    .line 161
    invoke-static {p0, p6}, Ljava/lang/Math;->min(FF)F

    .line 162
    .line 163
    .line 164
    move-result v1

    .line 165
    mul-float/2addr v1, v0

    .line 166
    invoke-virtual {p4}, Lcom/facebook/react/uimanager/style/CornerRadii;->getVertical()F

    .line 167
    .line 168
    .line 169
    move-result p4

    .line 170
    invoke-static {p0, p6}, Ljava/lang/Math;->min(FF)F

    .line 171
    .line 172
    .line 173
    move-result p0

    .line 174
    mul-float/2addr p0, p4

    .line 175
    invoke-direct {p3, v1, p0}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(FF)V

    .line 176
    .line 177
    .line 178
    invoke-direct {p5, v2, p1, p2, p3}, Lcom/facebook/react/uimanager/style/ComputedBorderRadius;-><init>(Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;)V

    .line 179
    .line 180
    .line 181
    return-object p5
.end method


# virtual methods
.method public final component1()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->uniform:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component10()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component11()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component12()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component13()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topRight:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component5()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomRight:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component6()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component7()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component8()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component9()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;)Lcom/facebook/react/uimanager/style/BorderRadiusStyle;
    .locals 0

    .line 1
    new-instance p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 2
    .line 3
    invoke-direct/range {p0 .. p13}, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;-><init>(Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;Lcom/facebook/react/uimanager/LengthPercentage;)V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 4

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    if-nez v1, :cond_1

    .line 9
    .line 10
    return v2

    .line 11
    :cond_1
    check-cast p1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->uniform:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->uniform:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 16
    .line 17
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-nez v1, :cond_2

    .line 22
    .line 23
    return v2

    .line 24
    :cond_2
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 25
    .line 26
    iget-object v3, p1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 27
    .line 28
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    if-nez v1, :cond_3

    .line 33
    .line 34
    return v2

    .line 35
    :cond_3
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topRight:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 36
    .line 37
    iget-object v3, p1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topRight:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 38
    .line 39
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    if-nez v1, :cond_4

    .line 44
    .line 45
    return v2

    .line 46
    :cond_4
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 47
    .line 48
    iget-object v3, p1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 49
    .line 50
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 51
    .line 52
    .line 53
    move-result v1

    .line 54
    if-nez v1, :cond_5

    .line 55
    .line 56
    return v2

    .line 57
    :cond_5
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomRight:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 58
    .line 59
    iget-object v3, p1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomRight:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 60
    .line 61
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 62
    .line 63
    .line 64
    move-result v1

    .line 65
    if-nez v1, :cond_6

    .line 66
    .line 67
    return v2

    .line 68
    :cond_6
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 69
    .line 70
    iget-object v3, p1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 71
    .line 72
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 73
    .line 74
    .line 75
    move-result v1

    .line 76
    if-nez v1, :cond_7

    .line 77
    .line 78
    return v2

    .line 79
    :cond_7
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 80
    .line 81
    iget-object v3, p1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 82
    .line 83
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 84
    .line 85
    .line 86
    move-result v1

    .line 87
    if-nez v1, :cond_8

    .line 88
    .line 89
    return v2

    .line 90
    :cond_8
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 91
    .line 92
    iget-object v3, p1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 93
    .line 94
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 95
    .line 96
    .line 97
    move-result v1

    .line 98
    if-nez v1, :cond_9

    .line 99
    .line 100
    return v2

    .line 101
    :cond_9
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 102
    .line 103
    iget-object v3, p1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 104
    .line 105
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 106
    .line 107
    .line 108
    move-result v1

    .line 109
    if-nez v1, :cond_a

    .line 110
    .line 111
    return v2

    .line 112
    :cond_a
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 113
    .line 114
    iget-object v3, p1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 115
    .line 116
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 117
    .line 118
    .line 119
    move-result v1

    .line 120
    if-nez v1, :cond_b

    .line 121
    .line 122
    return v2

    .line 123
    :cond_b
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 124
    .line 125
    iget-object v3, p1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 126
    .line 127
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 128
    .line 129
    .line 130
    move-result v1

    .line 131
    if-nez v1, :cond_c

    .line 132
    .line 133
    return v2

    .line 134
    :cond_c
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 135
    .line 136
    iget-object v3, p1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 137
    .line 138
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 139
    .line 140
    .line 141
    move-result v1

    .line 142
    if-nez v1, :cond_d

    .line 143
    .line 144
    return v2

    .line 145
    :cond_d
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 146
    .line 147
    iget-object p1, p1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 148
    .line 149
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 150
    .line 151
    .line 152
    move-result p0

    .line 153
    if-nez p0, :cond_e

    .line 154
    .line 155
    return v2

    .line 156
    :cond_e
    return v0
.end method

.method public final get(Lcom/facebook/react/uimanager/style/BorderRadiusProp;)Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 5
    .line 6
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 7
    .line 8
    .line 9
    move-result p1

    .line 10
    aget p1, v0, p1

    .line 11
    .line 12
    packed-switch p1, :pswitch_data_0

    .line 13
    .line 14
    .line 15
    invoke-static {}, Lw41;->a()V

    .line 16
    .line 17
    .line 18
    const/4 p0, 0x0

    .line 19
    return-object p0

    .line 20
    :pswitch_0
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 21
    .line 22
    return-object p0

    .line 23
    :pswitch_1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 24
    .line 25
    return-object p0

    .line 26
    :pswitch_2
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 27
    .line 28
    return-object p0

    .line 29
    :pswitch_3
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 30
    .line 31
    return-object p0

    .line 32
    :pswitch_4
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 33
    .line 34
    return-object p0

    .line 35
    :pswitch_5
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 36
    .line 37
    return-object p0

    .line 38
    :pswitch_6
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 39
    .line 40
    return-object p0

    .line 41
    :pswitch_7
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 42
    .line 43
    return-object p0

    .line 44
    :pswitch_8
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomRight:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 45
    .line 46
    return-object p0

    .line 47
    :pswitch_9
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 48
    .line 49
    return-object p0

    .line 50
    :pswitch_a
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topRight:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 51
    .line 52
    return-object p0

    .line 53
    :pswitch_b
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 54
    .line 55
    return-object p0

    .line 56
    :pswitch_c
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->uniform:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 57
    .line 58
    return-object p0

    .line 59
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_c
        :pswitch_b
        :pswitch_a
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final getBottomEnd()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBottomLeft()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBottomRight()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomRight:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBottomStart()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEndEnd()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEndStart()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getStartEnd()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getStartStart()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTopEnd()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTopLeft()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTopRight()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topRight:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTopStart()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getUniform()Lcom/facebook/react/uimanager/LengthPercentage;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->uniform:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-object p0
.end method

.method public final hasRoundedBorders()Z
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->uniform:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 6
    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topRight:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 10
    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 14
    .line 15
    if-nez v0, :cond_0

    .line 16
    .line 17
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomRight:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 18
    .line 19
    if-nez v0, :cond_0

    .line 20
    .line 21
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 22
    .line 23
    if-nez v0, :cond_0

    .line 24
    .line 25
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 26
    .line 27
    if-nez v0, :cond_0

    .line 28
    .line 29
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 30
    .line 31
    if-nez v0, :cond_0

    .line 32
    .line 33
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 34
    .line 35
    if-nez v0, :cond_0

    .line 36
    .line 37
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 38
    .line 39
    if-nez v0, :cond_0

    .line 40
    .line 41
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 42
    .line 43
    if-nez v0, :cond_0

    .line 44
    .line 45
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 46
    .line 47
    if-nez v0, :cond_0

    .line 48
    .line 49
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 50
    .line 51
    if-nez p0, :cond_0

    .line 52
    .line 53
    const/4 p0, 0x0

    .line 54
    return p0

    .line 55
    :cond_0
    const/4 p0, 0x1

    .line 56
    return p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->uniform:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-nez v0, :cond_0

    .line 5
    .line 6
    move v0, v1

    .line 7
    goto :goto_0

    .line 8
    :cond_0
    invoke-virtual {v0}, Lcom/facebook/react/uimanager/LengthPercentage;->hashCode()I

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    :goto_0
    mul-int/lit8 v0, v0, 0x1f

    .line 13
    .line 14
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 15
    .line 16
    if-nez v2, :cond_1

    .line 17
    .line 18
    move v2, v1

    .line 19
    goto :goto_1

    .line 20
    :cond_1
    invoke-virtual {v2}, Lcom/facebook/react/uimanager/LengthPercentage;->hashCode()I

    .line 21
    .line 22
    .line 23
    move-result v2

    .line 24
    :goto_1
    add-int/2addr v0, v2

    .line 25
    mul-int/lit8 v0, v0, 0x1f

    .line 26
    .line 27
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topRight:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 28
    .line 29
    if-nez v2, :cond_2

    .line 30
    .line 31
    move v2, v1

    .line 32
    goto :goto_2

    .line 33
    :cond_2
    invoke-virtual {v2}, Lcom/facebook/react/uimanager/LengthPercentage;->hashCode()I

    .line 34
    .line 35
    .line 36
    move-result v2

    .line 37
    :goto_2
    add-int/2addr v0, v2

    .line 38
    mul-int/lit8 v0, v0, 0x1f

    .line 39
    .line 40
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 41
    .line 42
    if-nez v2, :cond_3

    .line 43
    .line 44
    move v2, v1

    .line 45
    goto :goto_3

    .line 46
    :cond_3
    invoke-virtual {v2}, Lcom/facebook/react/uimanager/LengthPercentage;->hashCode()I

    .line 47
    .line 48
    .line 49
    move-result v2

    .line 50
    :goto_3
    add-int/2addr v0, v2

    .line 51
    mul-int/lit8 v0, v0, 0x1f

    .line 52
    .line 53
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomRight:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 54
    .line 55
    if-nez v2, :cond_4

    .line 56
    .line 57
    move v2, v1

    .line 58
    goto :goto_4

    .line 59
    :cond_4
    invoke-virtual {v2}, Lcom/facebook/react/uimanager/LengthPercentage;->hashCode()I

    .line 60
    .line 61
    .line 62
    move-result v2

    .line 63
    :goto_4
    add-int/2addr v0, v2

    .line 64
    mul-int/lit8 v0, v0, 0x1f

    .line 65
    .line 66
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 67
    .line 68
    if-nez v2, :cond_5

    .line 69
    .line 70
    move v2, v1

    .line 71
    goto :goto_5

    .line 72
    :cond_5
    invoke-virtual {v2}, Lcom/facebook/react/uimanager/LengthPercentage;->hashCode()I

    .line 73
    .line 74
    .line 75
    move-result v2

    .line 76
    :goto_5
    add-int/2addr v0, v2

    .line 77
    mul-int/lit8 v0, v0, 0x1f

    .line 78
    .line 79
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 80
    .line 81
    if-nez v2, :cond_6

    .line 82
    .line 83
    move v2, v1

    .line 84
    goto :goto_6

    .line 85
    :cond_6
    invoke-virtual {v2}, Lcom/facebook/react/uimanager/LengthPercentage;->hashCode()I

    .line 86
    .line 87
    .line 88
    move-result v2

    .line 89
    :goto_6
    add-int/2addr v0, v2

    .line 90
    mul-int/lit8 v0, v0, 0x1f

    .line 91
    .line 92
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 93
    .line 94
    if-nez v2, :cond_7

    .line 95
    .line 96
    move v2, v1

    .line 97
    goto :goto_7

    .line 98
    :cond_7
    invoke-virtual {v2}, Lcom/facebook/react/uimanager/LengthPercentage;->hashCode()I

    .line 99
    .line 100
    .line 101
    move-result v2

    .line 102
    :goto_7
    add-int/2addr v0, v2

    .line 103
    mul-int/lit8 v0, v0, 0x1f

    .line 104
    .line 105
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 106
    .line 107
    if-nez v2, :cond_8

    .line 108
    .line 109
    move v2, v1

    .line 110
    goto :goto_8

    .line 111
    :cond_8
    invoke-virtual {v2}, Lcom/facebook/react/uimanager/LengthPercentage;->hashCode()I

    .line 112
    .line 113
    .line 114
    move-result v2

    .line 115
    :goto_8
    add-int/2addr v0, v2

    .line 116
    mul-int/lit8 v0, v0, 0x1f

    .line 117
    .line 118
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 119
    .line 120
    if-nez v2, :cond_9

    .line 121
    .line 122
    move v2, v1

    .line 123
    goto :goto_9

    .line 124
    :cond_9
    invoke-virtual {v2}, Lcom/facebook/react/uimanager/LengthPercentage;->hashCode()I

    .line 125
    .line 126
    .line 127
    move-result v2

    .line 128
    :goto_9
    add-int/2addr v0, v2

    .line 129
    mul-int/lit8 v0, v0, 0x1f

    .line 130
    .line 131
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 132
    .line 133
    if-nez v2, :cond_a

    .line 134
    .line 135
    move v2, v1

    .line 136
    goto :goto_a

    .line 137
    :cond_a
    invoke-virtual {v2}, Lcom/facebook/react/uimanager/LengthPercentage;->hashCode()I

    .line 138
    .line 139
    .line 140
    move-result v2

    .line 141
    :goto_a
    add-int/2addr v0, v2

    .line 142
    mul-int/lit8 v0, v0, 0x1f

    .line 143
    .line 144
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 145
    .line 146
    if-nez v2, :cond_b

    .line 147
    .line 148
    move v2, v1

    .line 149
    goto :goto_b

    .line 150
    :cond_b
    invoke-virtual {v2}, Lcom/facebook/react/uimanager/LengthPercentage;->hashCode()I

    .line 151
    .line 152
    .line 153
    move-result v2

    .line 154
    :goto_b
    add-int/2addr v0, v2

    .line 155
    mul-int/lit8 v0, v0, 0x1f

    .line 156
    .line 157
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 158
    .line 159
    if-eqz p0, :cond_c

    .line 160
    .line 161
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/LengthPercentage;->hashCode()I

    .line 162
    .line 163
    .line 164
    move-result v1

    .line 165
    :cond_c
    add-int/2addr v0, v1

    .line 166
    return v0
.end method

.method public final resolve(ILandroid/content/Context;FF)Lcom/facebook/react/uimanager/style/ComputedBorderRadius;
    .locals 8

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    invoke-direct {v0, v1, v1}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(FF)V

    .line 8
    .line 9
    .line 10
    if-eqz p1, :cond_12

    .line 11
    .line 12
    const/4 v1, 0x1

    .line 13
    if-ne p1, v1, :cond_11

    .line 14
    .line 15
    sget-object p1, Lcom/facebook/react/modules/i18nmanager/I18nUtil;->Companion:Lcom/facebook/react/modules/i18nmanager/I18nUtil$Companion;

    .line 16
    .line 17
    invoke-virtual {p1}, Lcom/facebook/react/modules/i18nmanager/I18nUtil$Companion;->getInstance()Lcom/facebook/react/modules/i18nmanager/I18nUtil;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    invoke-virtual {p1, p2}, Lcom/facebook/react/modules/i18nmanager/I18nUtil;->doLeftAndRightSwapInRTL(Landroid/content/Context;)Z

    .line 22
    .line 23
    .line 24
    move-result p1

    .line 25
    iget-object p2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 26
    .line 27
    if-eqz p1, :cond_8

    .line 28
    .line 29
    if-nez p2, :cond_0

    .line 30
    .line 31
    iget-object p2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 32
    .line 33
    if-nez p2, :cond_0

    .line 34
    .line 35
    iget-object p2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topRight:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 36
    .line 37
    if-nez p2, :cond_0

    .line 38
    .line 39
    iget-object p2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->uniform:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 40
    .line 41
    :cond_0
    if-eqz p2, :cond_1

    .line 42
    .line 43
    new-instance p1, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 44
    .line 45
    invoke-direct {p1, p2, p3, p4}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(Lcom/facebook/react/uimanager/LengthPercentage;FF)V

    .line 46
    .line 47
    .line 48
    move-object v2, p1

    .line 49
    goto :goto_0

    .line 50
    :cond_1
    move-object v2, v0

    .line 51
    :goto_0
    iget-object p1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 52
    .line 53
    if-nez p1, :cond_2

    .line 54
    .line 55
    iget-object p1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 56
    .line 57
    if-nez p1, :cond_2

    .line 58
    .line 59
    iget-object p1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 60
    .line 61
    if-nez p1, :cond_2

    .line 62
    .line 63
    iget-object p1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->uniform:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 64
    .line 65
    :cond_2
    if-eqz p1, :cond_3

    .line 66
    .line 67
    new-instance p2, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 68
    .line 69
    invoke-direct {p2, p1, p3, p4}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(Lcom/facebook/react/uimanager/LengthPercentage;FF)V

    .line 70
    .line 71
    .line 72
    move-object v3, p2

    .line 73
    goto :goto_1

    .line 74
    :cond_3
    move-object v3, v0

    .line 75
    :goto_1
    iget-object p1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 76
    .line 77
    if-nez p1, :cond_4

    .line 78
    .line 79
    iget-object p1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 80
    .line 81
    if-nez p1, :cond_4

    .line 82
    .line 83
    iget-object p1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomRight:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 84
    .line 85
    if-nez p1, :cond_4

    .line 86
    .line 87
    iget-object p1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->uniform:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 88
    .line 89
    :cond_4
    if-eqz p1, :cond_5

    .line 90
    .line 91
    new-instance p2, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 92
    .line 93
    invoke-direct {p2, p1, p3, p4}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(Lcom/facebook/react/uimanager/LengthPercentage;FF)V

    .line 94
    .line 95
    .line 96
    move-object v4, p2

    .line 97
    goto :goto_2

    .line 98
    :cond_5
    move-object v4, v0

    .line 99
    :goto_2
    iget-object p1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 100
    .line 101
    if-nez p1, :cond_6

    .line 102
    .line 103
    iget-object p1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 104
    .line 105
    if-nez p1, :cond_6

    .line 106
    .line 107
    iget-object p1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 108
    .line 109
    if-nez p1, :cond_6

    .line 110
    .line 111
    iget-object p1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->uniform:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 112
    .line 113
    :cond_6
    if-eqz p1, :cond_7

    .line 114
    .line 115
    new-instance v0, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 116
    .line 117
    invoke-direct {v0, p1, p3, p4}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(Lcom/facebook/react/uimanager/LengthPercentage;FF)V

    .line 118
    .line 119
    .line 120
    :cond_7
    move-object v1, p0

    .line 121
    move v6, p3

    .line 122
    move v7, p4

    .line 123
    move-object v5, v0

    .line 124
    invoke-direct/range {v1 .. v7}, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->ensureNoOverlap(Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;FF)Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 125
    .line 126
    .line 127
    move-result-object p0

    .line 128
    return-object p0

    .line 129
    :cond_8
    move-object v1, p0

    .line 130
    move v5, p3

    .line 131
    move v6, p4

    .line 132
    if-nez p2, :cond_9

    .line 133
    .line 134
    iget-object p2, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 135
    .line 136
    if-nez p2, :cond_9

    .line 137
    .line 138
    iget-object p2, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 139
    .line 140
    if-nez p2, :cond_9

    .line 141
    .line 142
    iget-object p2, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->uniform:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 143
    .line 144
    :cond_9
    if-eqz p2, :cond_a

    .line 145
    .line 146
    new-instance p0, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 147
    .line 148
    invoke-direct {p0, p2, v5, v6}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(Lcom/facebook/react/uimanager/LengthPercentage;FF)V

    .line 149
    .line 150
    .line 151
    goto :goto_3

    .line 152
    :cond_a
    move-object p0, v0

    .line 153
    :goto_3
    iget-object p1, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 154
    .line 155
    if-nez p1, :cond_b

    .line 156
    .line 157
    iget-object p1, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 158
    .line 159
    if-nez p1, :cond_b

    .line 160
    .line 161
    iget-object p1, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topRight:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 162
    .line 163
    if-nez p1, :cond_b

    .line 164
    .line 165
    iget-object p1, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->uniform:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 166
    .line 167
    :cond_b
    if-eqz p1, :cond_c

    .line 168
    .line 169
    new-instance p2, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 170
    .line 171
    invoke-direct {p2, p1, v5, v6}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(Lcom/facebook/react/uimanager/LengthPercentage;FF)V

    .line 172
    .line 173
    .line 174
    move-object v2, p2

    .line 175
    goto :goto_4

    .line 176
    :cond_c
    move-object v2, v0

    .line 177
    :goto_4
    iget-object p1, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 178
    .line 179
    if-nez p1, :cond_d

    .line 180
    .line 181
    iget-object p1, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 182
    .line 183
    if-nez p1, :cond_d

    .line 184
    .line 185
    iget-object p1, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 186
    .line 187
    if-nez p1, :cond_d

    .line 188
    .line 189
    iget-object p1, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->uniform:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 190
    .line 191
    :cond_d
    if-eqz p1, :cond_e

    .line 192
    .line 193
    new-instance p2, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 194
    .line 195
    invoke-direct {p2, p1, v5, v6}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(Lcom/facebook/react/uimanager/LengthPercentage;FF)V

    .line 196
    .line 197
    .line 198
    move-object v3, p2

    .line 199
    goto :goto_5

    .line 200
    :cond_e
    move-object v3, v0

    .line 201
    :goto_5
    iget-object p1, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 202
    .line 203
    if-nez p1, :cond_f

    .line 204
    .line 205
    iget-object p1, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 206
    .line 207
    if-nez p1, :cond_f

    .line 208
    .line 209
    iget-object p1, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomRight:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 210
    .line 211
    if-nez p1, :cond_f

    .line 212
    .line 213
    iget-object p1, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->uniform:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 214
    .line 215
    :cond_f
    if-eqz p1, :cond_10

    .line 216
    .line 217
    new-instance v0, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 218
    .line 219
    invoke-direct {v0, p1, v5, v6}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(Lcom/facebook/react/uimanager/LengthPercentage;FF)V

    .line 220
    .line 221
    .line 222
    :cond_10
    move-object v4, v0

    .line 223
    move-object v0, v1

    .line 224
    move-object v1, p0

    .line 225
    invoke-direct/range {v0 .. v6}, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->ensureNoOverlap(Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;FF)Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 226
    .line 227
    .line 228
    move-result-object p0

    .line 229
    return-object p0

    .line 230
    :cond_11
    const-string p0, "Expected?.resolved layout direction"

    .line 231
    .line 232
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 233
    .line 234
    .line 235
    const/4 p0, 0x0

    .line 236
    return-object p0

    .line 237
    :cond_12
    move-object v1, p0

    .line 238
    move v5, p3

    .line 239
    move v6, p4

    .line 240
    iget-object p0, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 241
    .line 242
    if-nez p0, :cond_13

    .line 243
    .line 244
    iget-object p0, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 245
    .line 246
    if-nez p0, :cond_13

    .line 247
    .line 248
    iget-object p0, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 249
    .line 250
    if-nez p0, :cond_13

    .line 251
    .line 252
    iget-object p0, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->uniform:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 253
    .line 254
    :cond_13
    if-eqz p0, :cond_14

    .line 255
    .line 256
    new-instance p1, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 257
    .line 258
    invoke-direct {p1, p0, v5, v6}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(Lcom/facebook/react/uimanager/LengthPercentage;FF)V

    .line 259
    .line 260
    .line 261
    goto :goto_6

    .line 262
    :cond_14
    move-object p1, v0

    .line 263
    :goto_6
    iget-object p0, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 264
    .line 265
    if-nez p0, :cond_15

    .line 266
    .line 267
    iget-object p0, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 268
    .line 269
    if-nez p0, :cond_15

    .line 270
    .line 271
    iget-object p0, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topRight:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 272
    .line 273
    if-nez p0, :cond_15

    .line 274
    .line 275
    iget-object p0, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->uniform:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 276
    .line 277
    :cond_15
    if-eqz p0, :cond_16

    .line 278
    .line 279
    new-instance p2, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 280
    .line 281
    invoke-direct {p2, p0, v5, v6}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(Lcom/facebook/react/uimanager/LengthPercentage;FF)V

    .line 282
    .line 283
    .line 284
    move-object v2, p2

    .line 285
    goto :goto_7

    .line 286
    :cond_16
    move-object v2, v0

    .line 287
    :goto_7
    iget-object p0, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 288
    .line 289
    if-nez p0, :cond_17

    .line 290
    .line 291
    iget-object p0, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 292
    .line 293
    if-nez p0, :cond_17

    .line 294
    .line 295
    iget-object p0, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 296
    .line 297
    if-nez p0, :cond_17

    .line 298
    .line 299
    iget-object p0, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->uniform:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 300
    .line 301
    :cond_17
    if-eqz p0, :cond_18

    .line 302
    .line 303
    new-instance p2, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 304
    .line 305
    invoke-direct {p2, p0, v5, v6}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(Lcom/facebook/react/uimanager/LengthPercentage;FF)V

    .line 306
    .line 307
    .line 308
    move-object v3, p2

    .line 309
    goto :goto_8

    .line 310
    :cond_18
    move-object v3, v0

    .line 311
    :goto_8
    iget-object p0, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 312
    .line 313
    if-nez p0, :cond_19

    .line 314
    .line 315
    iget-object p0, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 316
    .line 317
    if-nez p0, :cond_19

    .line 318
    .line 319
    iget-object p0, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomRight:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 320
    .line 321
    if-nez p0, :cond_19

    .line 322
    .line 323
    iget-object p0, v1, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->uniform:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 324
    .line 325
    :cond_19
    if-eqz p0, :cond_1a

    .line 326
    .line 327
    new-instance v0, Lcom/facebook/react/uimanager/style/CornerRadii;

    .line 328
    .line 329
    invoke-direct {v0, p0, v5, v6}, Lcom/facebook/react/uimanager/style/CornerRadii;-><init>(Lcom/facebook/react/uimanager/LengthPercentage;FF)V

    .line 330
    .line 331
    .line 332
    :cond_1a
    move-object v4, v0

    .line 333
    move-object v0, v1

    .line 334
    move-object v1, p1

    .line 335
    invoke-direct/range {v0 .. v6}, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->ensureNoOverlap(Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;Lcom/facebook/react/uimanager/style/CornerRadii;FF)Lcom/facebook/react/uimanager/style/ComputedBorderRadius;

    .line 336
    .line 337
    .line 338
    move-result-object p0

    .line 339
    return-object p0
.end method

.method public final set(Lcom/facebook/react/uimanager/style/BorderRadiusProp;Lcom/facebook/react/uimanager/LengthPercentage;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 5
    .line 6
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 7
    .line 8
    .line 9
    move-result p1

    .line 10
    aget p1, v0, p1

    .line 11
    .line 12
    packed-switch p1, :pswitch_data_0

    .line 13
    .line 14
    .line 15
    invoke-static {}, Lw41;->a()V

    .line 16
    .line 17
    .line 18
    return-void

    .line 19
    :pswitch_0
    iput-object p2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 20
    .line 21
    return-void

    .line 22
    :pswitch_1
    iput-object p2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 23
    .line 24
    return-void

    .line 25
    :pswitch_2
    iput-object p2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 26
    .line 27
    return-void

    .line 28
    :pswitch_3
    iput-object p2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 29
    .line 30
    return-void

    .line 31
    :pswitch_4
    iput-object p2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 32
    .line 33
    return-void

    .line 34
    :pswitch_5
    iput-object p2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 35
    .line 36
    return-void

    .line 37
    :pswitch_6
    iput-object p2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 38
    .line 39
    return-void

    .line 40
    :pswitch_7
    iput-object p2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 41
    .line 42
    return-void

    .line 43
    :pswitch_8
    iput-object p2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomRight:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 44
    .line 45
    return-void

    .line 46
    :pswitch_9
    iput-object p2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 47
    .line 48
    return-void

    .line 49
    :pswitch_a
    iput-object p2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topRight:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 50
    .line 51
    return-void

    .line 52
    :pswitch_b
    iput-object p2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 53
    .line 54
    return-void

    .line 55
    :pswitch_c
    iput-object p2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->uniform:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 56
    .line 57
    return-void

    .line 58
    nop

    .line 59
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_c
        :pswitch_b
        :pswitch_a
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final setBottomEnd(Lcom/facebook/react/uimanager/LengthPercentage;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-void
.end method

.method public final setBottomLeft(Lcom/facebook/react/uimanager/LengthPercentage;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-void
.end method

.method public final setBottomRight(Lcom/facebook/react/uimanager/LengthPercentage;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomRight:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-void
.end method

.method public final setBottomStart(Lcom/facebook/react/uimanager/LengthPercentage;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-void
.end method

.method public final setEndEnd(Lcom/facebook/react/uimanager/LengthPercentage;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-void
.end method

.method public final setEndStart(Lcom/facebook/react/uimanager/LengthPercentage;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-void
.end method

.method public final setStartEnd(Lcom/facebook/react/uimanager/LengthPercentage;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-void
.end method

.method public final setStartStart(Lcom/facebook/react/uimanager/LengthPercentage;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-void
.end method

.method public final setTopEnd(Lcom/facebook/react/uimanager/LengthPercentage;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-void
.end method

.method public final setTopLeft(Lcom/facebook/react/uimanager/LengthPercentage;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-void
.end method

.method public final setTopRight(Lcom/facebook/react/uimanager/LengthPercentage;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topRight:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-void
.end method

.method public final setTopStart(Lcom/facebook/react/uimanager/LengthPercentage;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-void
.end method

.method public final setUniform(Lcom/facebook/react/uimanager/LengthPercentage;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->uniform:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    return-void
.end method

.method public toString()Ljava/lang/String;
    .locals 14

    .line 1
    iget-object v0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->uniform:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topRight:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 6
    .line 7
    iget-object v3, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomLeft:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 8
    .line 9
    iget-object v4, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomRight:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 10
    .line 11
    iget-object v5, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 12
    .line 13
    iget-object v6, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->topEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 14
    .line 15
    iget-object v7, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 16
    .line 17
    iget-object v8, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->bottomEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 18
    .line 19
    iget-object v9, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 20
    .line 21
    iget-object v10, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->startEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 22
    .line 23
    iget-object v11, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endStart:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 24
    .line 25
    iget-object p0, p0, Lcom/facebook/react/uimanager/style/BorderRadiusStyle;->endEnd:Lcom/facebook/react/uimanager/LengthPercentage;

    .line 26
    .line 27
    new-instance v12, Ljava/lang/StringBuilder;

    .line 28
    .line 29
    const-string v13, "BorderRadiusStyle(uniform="

    .line 30
    .line 31
    invoke-direct {v12, v13}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    invoke-virtual {v12, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 35
    .line 36
    .line 37
    const-string v0, ", topLeft="

    .line 38
    .line 39
    invoke-virtual {v12, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    invoke-virtual {v12, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    const-string v0, ", topRight="

    .line 46
    .line 47
    invoke-virtual {v12, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    invoke-virtual {v12, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    const-string v0, ", bottomLeft="

    .line 54
    .line 55
    invoke-virtual {v12, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 56
    .line 57
    .line 58
    invoke-virtual {v12, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 59
    .line 60
    .line 61
    const-string v0, ", bottomRight="

    .line 62
    .line 63
    invoke-virtual {v12, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 64
    .line 65
    .line 66
    invoke-virtual {v12, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 67
    .line 68
    .line 69
    const-string v0, ", topStart="

    .line 70
    .line 71
    invoke-virtual {v12, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 72
    .line 73
    .line 74
    invoke-virtual {v12, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 75
    .line 76
    .line 77
    const-string v0, ", topEnd="

    .line 78
    .line 79
    invoke-virtual {v12, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 80
    .line 81
    .line 82
    invoke-virtual {v12, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 83
    .line 84
    .line 85
    const-string v0, ", bottomStart="

    .line 86
    .line 87
    invoke-virtual {v12, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 88
    .line 89
    .line 90
    invoke-virtual {v12, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 91
    .line 92
    .line 93
    const-string v0, ", bottomEnd="

    .line 94
    .line 95
    invoke-virtual {v12, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 96
    .line 97
    .line 98
    invoke-virtual {v12, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 99
    .line 100
    .line 101
    const-string v0, ", startStart="

    .line 102
    .line 103
    invoke-virtual {v12, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 104
    .line 105
    .line 106
    invoke-virtual {v12, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 107
    .line 108
    .line 109
    const-string v0, ", startEnd="

    .line 110
    .line 111
    invoke-virtual {v12, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 112
    .line 113
    .line 114
    invoke-virtual {v12, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 115
    .line 116
    .line 117
    const-string v0, ", endStart="

    .line 118
    .line 119
    invoke-virtual {v12, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 120
    .line 121
    .line 122
    invoke-virtual {v12, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 123
    .line 124
    .line 125
    const-string v0, ", endEnd="

    .line 126
    .line 127
    invoke-virtual {v12, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 128
    .line 129
    .line 130
    invoke-virtual {v12, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 131
    .line 132
    .line 133
    const-string p0, ")"

    .line 134
    .line 135
    invoke-virtual {v12, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 136
    .line 137
    .line 138
    invoke-virtual {v12}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 139
    .line 140
    .line 141
    move-result-object p0

    .line 142
    return-object p0
.end method
