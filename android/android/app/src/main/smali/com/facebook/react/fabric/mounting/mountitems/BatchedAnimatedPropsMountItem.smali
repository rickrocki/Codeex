.class public final Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/fabric/mounting/mountitems/MountItem;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;
    }
.end annotation


# static fields
.field private static final CMD_BACKGROUND_COLOR:I = 0xf

.field private static final CMD_BORDER_BLOCK_COLOR:I = 0x2f

.field private static final CMD_BORDER_BLOCK_END_COLOR:I = 0x31

.field private static final CMD_BORDER_BLOCK_START_COLOR:I = 0x30

.field private static final CMD_BORDER_BOTTOM_COLOR:I = 0x2a

.field private static final CMD_BORDER_BOTTOM_END_RADIUS:I = 0x1c

.field private static final CMD_BORDER_BOTTOM_LEFT_RADIUS:I = 0x19

.field private static final CMD_BORDER_BOTTOM_RIGHT_RADIUS:I = 0x1a

.field private static final CMD_BORDER_BOTTOM_START_RADIUS:I = 0x1b

.field private static final CMD_BORDER_COLOR:I = 0x28

.field private static final CMD_BORDER_END_COLOR:I = 0x2e

.field private static final CMD_BORDER_END_END_RADIUS:I = 0x20

.field private static final CMD_BORDER_END_START_RADIUS:I = 0x1f

.field private static final CMD_BORDER_LEFT_COLOR:I = 0x2b

.field private static final CMD_BORDER_RADIUS:I = 0x14

.field private static final CMD_BORDER_RIGHT_COLOR:I = 0x2c

.field private static final CMD_BORDER_START_COLOR:I = 0x2d

.field private static final CMD_BORDER_START_END_RADIUS:I = 0x1e

.field private static final CMD_BORDER_START_START_RADIUS:I = 0x1d

.field private static final CMD_BORDER_TOP_COLOR:I = 0x29

.field private static final CMD_BORDER_TOP_END_RADIUS:I = 0x18

.field private static final CMD_BORDER_TOP_LEFT_RADIUS:I = 0x15

.field private static final CMD_BORDER_TOP_RIGHT_RADIUS:I = 0x16

.field private static final CMD_BORDER_TOP_START_RADIUS:I = 0x17

.field private static final CMD_COLOR:I = 0x10

.field private static final CMD_ELEVATION:I = 0xb

.field private static final CMD_END_OF_TRANSFORM:I = 0x3

.field private static final CMD_END_OF_VIEW:I = 0x4

.field private static final CMD_MATRIX:I = 0x6f

.field private static final CMD_OPACITY:I = 0xa

.field private static final CMD_OUTLINE_COLOR:I = 0x32

.field private static final CMD_OUTLINE_OFFSET:I = 0x33

.field private static final CMD_OUTLINE_WIDTH:I = 0x34

.field private static final CMD_PERSPECTIVE:I = 0x70

.field private static final CMD_PLACEHOLDER_TEXT_COLOR:I = 0x12

.field private static final CMD_RAW_PROPS:I = 0x5

.field private static final CMD_ROTATE:I = 0x69

.field private static final CMD_ROTATE_X:I = 0x6a

.field private static final CMD_ROTATE_Y:I = 0x6b

.field private static final CMD_ROTATE_Z:I = 0x6c

.field private static final CMD_SCALE:I = 0x66

.field private static final CMD_SCALE_X:I = 0x67

.field private static final CMD_SCALE_Y:I = 0x68

.field private static final CMD_SHADOW_COLOR:I = 0x13

.field private static final CMD_SHADOW_OPACITY:I = 0xd

.field private static final CMD_SHADOW_RADIUS:I = 0xe

.field private static final CMD_SKEW_X:I = 0x6d

.field private static final CMD_SKEW_Y:I = 0x6e

.field private static final CMD_START_OF_TRANSFORM:I = 0x2

.field private static final CMD_START_OF_VIEW:I = 0x1

.field private static final CMD_TINT_COLOR:I = 0x11

.field private static final CMD_TRANSLATE_X:I = 0x64

.field private static final CMD_TRANSLATE_Y:I = 0x65

.field private static final CMD_UNIT_PERCENT:I = 0xcb

.field private static final CMD_UNIT_PX:I = 0xca

.field private static final CMD_Z_INDEX:I = 0xc

.field public static final Companion:Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;


# instance fields
.field private final doubleBuffer:[D

.field private final intBuffer:[I

.field private final mountItemDispatcher:Lcom/facebook/react/fabric/mounting/MountItemDispatcher;

.field private final rawPropsBuffer:[Ljava/lang/Object;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->Companion:Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>([I[D[Ljava/lang/Object;Lcom/facebook/react/fabric/mounting/MountItemDispatcher;)V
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
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object p1, p0, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->intBuffer:[I

    .line 17
    .line 18
    iput-object p2, p0, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->doubleBuffer:[D

    .line 19
    .line 20
    iput-object p3, p0, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->rawPropsBuffer:[Ljava/lang/Object;

    .line 21
    .line 22
    iput-object p4, p0, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->mountItemDispatcher:Lcom/facebook/react/fabric/mounting/MountItemDispatcher;

    .line 23
    .line 24
    return-void
.end method

.method public static synthetic a(Ljava/util/ArrayList;ILcom/facebook/react/bridge/ReadableMap;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->toString$lambda$0(Ljava/util/List;ILcom/facebook/react/bridge/ReadableMap;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic b(Lcom/facebook/react/fabric/mounting/MountingManager;Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;ILcom/facebook/react/bridge/ReadableMap;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->execute$lambda$0(Lcom/facebook/react/fabric/mounting/MountingManager;Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;ILcom/facebook/react/bridge/ReadableMap;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final execute$lambda$0(Lcom/facebook/react/fabric/mounting/MountingManager;Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;ILcom/facebook/react/bridge/ReadableMap;)Ln13;
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    :try_start_0
    invoke-virtual {p0, p2, p3}, Lcom/facebook/react/fabric/mounting/MountingManager;->updateAnimatedPropsSynchronously(ILcom/facebook/react/bridge/ReadableMap;)Z

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    if-nez p0, :cond_0

    .line 9
    .line 10
    iget-object p0, p1, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->mountItemDispatcher:Lcom/facebook/react/fabric/mounting/MountItemDispatcher;

    .line 11
    .line 12
    new-instance p1, Lcom/facebook/react/fabric/mounting/mountitems/SynchronousMountItem;

    .line 13
    .line 14
    invoke-direct {p1, p2, p3}, Lcom/facebook/react/fabric/mounting/mountitems/SynchronousMountItem;-><init>(ILcom/facebook/react/bridge/ReadableMap;)V

    .line 15
    .line 16
    .line 17
    invoke-virtual {p0, p1}, Lcom/facebook/react/fabric/mounting/MountItemDispatcher;->addMountItem(Lcom/facebook/react/fabric/mounting/mountitems/MountItem;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 18
    .line 19
    .line 20
    :catch_0
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 21
    .line 22
    return-object p0
.end method

.method private static final toString$lambda$0(Ljava/util/List;ILcom/facebook/react/bridge/ReadableMap;)Ln13;
    .locals 2

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p2}, Lcom/facebook/react/bridge/ReadableMap;->toHashMap()Ljava/util/HashMap;

    .line 5
    .line 6
    .line 7
    move-result-object p2

    .line 8
    new-instance v0, Ljava/lang/StringBuilder;

    .line 9
    .line 10
    const-string v1, "["

    .line 11
    .line 12
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    const-string p1, "]: "

    .line 19
    .line 20
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object p1

    .line 30
    invoke-interface {p0, p1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 31
    .line 32
    .line 33
    sget-object p0, Ln13;->a:Ln13;

    .line 34
    .line 35
    return-object p0
.end method


# virtual methods
.method public final decode$ReactAndroid(Lkotlin/jvm/functions/Function2;)V
    .locals 21
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function2;",
            ")V"
        }
    .end annotation

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    const/4 v3, 0x0

    .line 9
    const/4 v4, 0x0

    .line 10
    const/4 v5, 0x0

    .line 11
    :goto_0
    iget-object v6, v0, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->intBuffer:[I

    .line 12
    .line 13
    array-length v7, v6

    .line 14
    if-ge v3, v7, :cond_9

    .line 15
    .line 16
    add-int/lit8 v7, v3, 0x1

    .line 17
    .line 18
    aget v8, v6, v3

    .line 19
    .line 20
    const/4 v9, 0x1

    .line 21
    if-ne v8, v9, :cond_8

    .line 22
    .line 23
    add-int/lit8 v8, v3, 0x2

    .line 24
    .line 25
    aget v7, v6, v7

    .line 26
    .line 27
    aget v9, v6, v8

    .line 28
    .line 29
    const/4 v10, 0x5

    .line 30
    const/4 v11, 0x4

    .line 31
    if-ne v9, v10, :cond_1

    .line 32
    .line 33
    add-int/lit8 v8, v3, 0x3

    .line 34
    .line 35
    aget v6, v6, v8

    .line 36
    .line 37
    if-ne v6, v11, :cond_0

    .line 38
    .line 39
    add-int/lit8 v3, v3, 0x4

    .line 40
    .line 41
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 42
    .line 43
    .line 44
    move-result-object v6

    .line 45
    iget-object v7, v0, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->rawPropsBuffer:[Ljava/lang/Object;

    .line 46
    .line 47
    add-int/lit8 v8, v5, 0x1

    .line 48
    .line 49
    aget-object v5, v7, v5

    .line 50
    .line 51
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 52
    .line 53
    .line 54
    check-cast v5, Lcom/facebook/react/bridge/ReadableMap;

    .line 55
    .line 56
    invoke-interface {v1, v6, v5}, Lkotlin/jvm/functions/Function2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 57
    .line 58
    .line 59
    move v5, v8

    .line 60
    goto :goto_0

    .line 61
    :cond_0
    const-string v0, "Raw props must be the whole view"

    .line 62
    .line 63
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 64
    .line 65
    .line 66
    return-void

    .line 67
    :cond_1
    new-instance v13, Lcom/facebook/react/bridge/JavaOnlyMap;

    .line 68
    .line 69
    invoke-direct {v13}, Lcom/facebook/react/bridge/JavaOnlyMap;-><init>()V

    .line 70
    .line 71
    .line 72
    :goto_1
    iget-object v3, v0, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->intBuffer:[I

    .line 73
    .line 74
    add-int/lit8 v6, v8, 0x1

    .line 75
    .line 76
    aget v3, v3, v8

    .line 77
    .line 78
    if-ne v3, v11, :cond_2

    .line 79
    .line 80
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 81
    .line 82
    .line 83
    move-result-object v3

    .line 84
    invoke-interface {v1, v3, v13}, Lkotlin/jvm/functions/Function2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 85
    .line 86
    .line 87
    move v3, v6

    .line 88
    goto :goto_0

    .line 89
    :cond_2
    const/4 v9, 0x2

    .line 90
    if-eq v3, v9, :cond_3

    .line 91
    .line 92
    packed-switch v3, :pswitch_data_0

    .line 93
    .line 94
    .line 95
    packed-switch v3, :pswitch_data_1

    .line 96
    .line 97
    .line 98
    const-string v0, "Unknown animated prop command: "

    .line 99
    .line 100
    invoke-static {v3, v0}, Lkk;->d(ILjava/lang/String;)V

    .line 101
    .line 102
    .line 103
    return-void

    .line 104
    :pswitch_0
    sget-object v12, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->Companion:Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;

    .line 105
    .line 106
    invoke-static {v12, v3}, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;->access$commandToString(Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;I)Ljava/lang/String;

    .line 107
    .line 108
    .line 109
    move-result-object v14

    .line 110
    iget-object v3, v0, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->intBuffer:[I

    .line 111
    .line 112
    add-int/lit8 v8, v8, 0x2

    .line 113
    .line 114
    aget v15, v3, v6

    .line 115
    .line 116
    iget-object v3, v0, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->doubleBuffer:[D

    .line 117
    .line 118
    add-int/lit8 v6, v4, 0x1

    .line 119
    .line 120
    aget-wide v16, v3, v4

    .line 121
    .line 122
    invoke-static/range {v12 .. v17}, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;->access$putLength(Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;Lcom/facebook/react/bridge/JavaOnlyMap;Ljava/lang/String;ID)V

    .line 123
    .line 124
    .line 125
    move v4, v6

    .line 126
    goto :goto_1

    .line 127
    :pswitch_1
    sget-object v9, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->Companion:Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;

    .line 128
    .line 129
    invoke-static {v9, v3}, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;->access$commandToString(Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;I)Ljava/lang/String;

    .line 130
    .line 131
    .line 132
    move-result-object v3

    .line 133
    iget-object v9, v0, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->intBuffer:[I

    .line 134
    .line 135
    add-int/lit8 v8, v8, 0x2

    .line 136
    .line 137
    aget v6, v9, v6

    .line 138
    .line 139
    invoke-virtual {v13, v3, v6}, Lcom/facebook/react/bridge/JavaOnlyMap;->putInt(Ljava/lang/String;I)V

    .line 140
    .line 141
    .line 142
    goto :goto_1

    .line 143
    :pswitch_2
    sget-object v8, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->Companion:Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;

    .line 144
    .line 145
    invoke-static {v8, v3}, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;->access$commandToString(Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;I)Ljava/lang/String;

    .line 146
    .line 147
    .line 148
    move-result-object v3

    .line 149
    iget-object v8, v0, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->doubleBuffer:[D

    .line 150
    .line 151
    add-int/lit8 v9, v4, 0x1

    .line 152
    .line 153
    aget-wide v14, v8, v4

    .line 154
    .line 155
    invoke-virtual {v13, v3, v14, v15}, Lcom/facebook/react/bridge/JavaOnlyMap;->putDouble(Ljava/lang/String;D)V

    .line 156
    .line 157
    .line 158
    move v8, v6

    .line 159
    move v4, v9

    .line 160
    goto :goto_1

    .line 161
    :cond_3
    new-instance v3, Lcom/facebook/react/bridge/JavaOnlyArray;

    .line 162
    .line 163
    invoke-direct {v3}, Lcom/facebook/react/bridge/JavaOnlyArray;-><init>()V

    .line 164
    .line 165
    .line 166
    :goto_2
    iget-object v8, v0, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->intBuffer:[I

    .line 167
    .line 168
    add-int/lit8 v9, v6, 0x1

    .line 169
    .line 170
    aget v8, v8, v6

    .line 171
    .line 172
    const/4 v10, 0x3

    .line 173
    if-ne v8, v10, :cond_4

    .line 174
    .line 175
    const-string v6, "transform"

    .line 176
    .line 177
    invoke-virtual {v13, v6, v3}, Lcom/facebook/react/bridge/JavaOnlyMap;->putArray(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 178
    .line 179
    .line 180
    move v8, v9

    .line 181
    goto :goto_1

    .line 182
    :cond_4
    sget-object v14, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->Companion:Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;

    .line 183
    .line 184
    invoke-static {v14, v8}, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;->access$transformCommandToString(Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;I)Ljava/lang/String;

    .line 185
    .line 186
    .line 187
    move-result-object v10

    .line 188
    new-instance v15, Lcom/facebook/react/bridge/JavaOnlyMap;

    .line 189
    .line 190
    invoke-direct {v15}, Lcom/facebook/react/bridge/JavaOnlyMap;-><init>()V

    .line 191
    .line 192
    .line 193
    const/16 v12, 0x64

    .line 194
    .line 195
    if-eq v8, v12, :cond_7

    .line 196
    .line 197
    const/16 v12, 0x65

    .line 198
    .line 199
    if-eq v8, v12, :cond_7

    .line 200
    .line 201
    const/16 v6, 0x6f

    .line 202
    .line 203
    if-eq v8, v6, :cond_5

    .line 204
    .line 205
    iget-object v6, v0, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->doubleBuffer:[D

    .line 206
    .line 207
    add-int/lit8 v8, v4, 0x1

    .line 208
    .line 209
    aget-wide v11, v6, v4

    .line 210
    .line 211
    invoke-virtual {v15, v10, v11, v12}, Lcom/facebook/react/bridge/JavaOnlyMap;->putDouble(Ljava/lang/String;D)V

    .line 212
    .line 213
    .line 214
    move-object v2, v3

    .line 215
    move v4, v8

    .line 216
    move v6, v9

    .line 217
    goto :goto_5

    .line 218
    :cond_5
    new-instance v6, Lcom/facebook/react/bridge/JavaOnlyArray;

    .line 219
    .line 220
    invoke-direct {v6}, Lcom/facebook/react/bridge/JavaOnlyArray;-><init>()V

    .line 221
    .line 222
    .line 223
    const/4 v8, 0x0

    .line 224
    :goto_3
    const/16 v11, 0x10

    .line 225
    .line 226
    if-ge v8, v11, :cond_6

    .line 227
    .line 228
    iget-object v11, v0, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->doubleBuffer:[D

    .line 229
    .line 230
    add-int/lit8 v12, v4, 0x1

    .line 231
    .line 232
    move-object/from16 v20, v3

    .line 233
    .line 234
    aget-wide v2, v11, v4

    .line 235
    .line 236
    invoke-virtual {v6, v2, v3}, Lcom/facebook/react/bridge/JavaOnlyArray;->pushDouble(D)V

    .line 237
    .line 238
    .line 239
    add-int/lit8 v8, v8, 0x1

    .line 240
    .line 241
    move v4, v12

    .line 242
    move-object/from16 v3, v20

    .line 243
    .line 244
    goto :goto_3

    .line 245
    :cond_6
    move-object/from16 v20, v3

    .line 246
    .line 247
    invoke-virtual {v15, v10, v6}, Lcom/facebook/react/bridge/JavaOnlyMap;->putArray(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 248
    .line 249
    .line 250
    move v6, v9

    .line 251
    :goto_4
    move-object/from16 v2, v20

    .line 252
    .line 253
    goto :goto_5

    .line 254
    :cond_7
    move-object/from16 v20, v3

    .line 255
    .line 256
    iget-object v2, v0, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->intBuffer:[I

    .line 257
    .line 258
    add-int/lit8 v6, v6, 0x2

    .line 259
    .line 260
    aget v17, v2, v9

    .line 261
    .line 262
    iget-object v2, v0, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->doubleBuffer:[D

    .line 263
    .line 264
    add-int/lit8 v3, v4, 0x1

    .line 265
    .line 266
    aget-wide v18, v2, v4

    .line 267
    .line 268
    move-object/from16 v16, v10

    .line 269
    .line 270
    invoke-static/range {v14 .. v19}, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;->access$putLength(Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;Lcom/facebook/react/bridge/JavaOnlyMap;Ljava/lang/String;ID)V

    .line 271
    .line 272
    .line 273
    move v4, v3

    .line 274
    goto :goto_4

    .line 275
    :goto_5
    invoke-virtual {v2, v15}, Lcom/facebook/react/bridge/JavaOnlyArray;->pushMap(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 276
    .line 277
    .line 278
    move-object v3, v2

    .line 279
    const/4 v11, 0x4

    .line 280
    goto :goto_2

    .line 281
    :cond_8
    const-string v0, "Expected start of animated view, got "

    .line 282
    .line 283
    invoke-static {v8, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 284
    .line 285
    .line 286
    move-result-object v0

    .line 287
    invoke-static {v0}, Lkk;->e(Ljava/lang/Object;)V

    .line 288
    .line 289
    .line 290
    return-void

    .line 291
    :cond_9
    iget-object v1, v0, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->doubleBuffer:[D

    .line 292
    .line 293
    array-length v1, v1

    .line 294
    if-ne v4, v1, :cond_a

    .line 295
    .line 296
    iget-object v0, v0, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->rawPropsBuffer:[Ljava/lang/Object;

    .line 297
    .line 298
    array-length v0, v0

    .line 299
    if-ne v5, v0, :cond_a

    .line 300
    .line 301
    return-void

    .line 302
    :cond_a
    const-string v0, "Unused values in animated props buffer"

    .line 303
    .line 304
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 305
    .line 306
    .line 307
    return-void

    .line 308
    nop

    .line 309
    :pswitch_data_0
    .packed-switch 0xa
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
    .end packed-switch

    .line 310
    .line 311
    .line 312
    .line 313
    .line 314
    .line 315
    .line 316
    .line 317
    .line 318
    .line 319
    .line 320
    .line 321
    .line 322
    .line 323
    .line 324
    .line 325
    .line 326
    .line 327
    .line 328
    .line 329
    .line 330
    .line 331
    .line 332
    .line 333
    .line 334
    .line 335
    .line 336
    .line 337
    .line 338
    .line 339
    .line 340
    .line 341
    .line 342
    .line 343
    .line 344
    .line 345
    .line 346
    .line 347
    .line 348
    .line 349
    .line 350
    .line 351
    .line 352
    .line 353
    .line 354
    .line 355
    .line 356
    .line 357
    .line 358
    .line 359
    :pswitch_data_1
    .packed-switch 0x28
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_2
        :pswitch_2
    .end packed-switch
.end method

.method public execute(Lcom/facebook/react/fabric/mounting/MountingManager;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lyh;

    .line 5
    .line 6
    invoke-direct {v0, p1, p0}, Lyh;-><init>(Lcom/facebook/react/fabric/mounting/MountingManager;Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {p0, v0}, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->decode$ReactAndroid(Lkotlin/jvm/functions/Function2;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public getSurfaceId()I
    .locals 0

    .line 1
    const/4 p0, -0x1

    .line 2
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 6

    .line 1
    sget-boolean v0, Lcom/facebook/react/fabric/FabricUIManager;->IS_DEVELOPMENT_ENVIRONMENT:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    const-string p0, "BATCHED UPDATE PROPS <hidden>"

    .line 6
    .line 7
    return-object p0

    .line 8
    :cond_0
    new-instance v0, Ljava/util/ArrayList;

    .line 9
    .line 10
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 11
    .line 12
    .line 13
    new-instance v1, Lzh;

    .line 14
    .line 15
    const/4 v2, 0x0

    .line 16
    invoke-direct {v1, v0, v2}, Lzh;-><init>(Ljava/lang/Object;B)V

    .line 17
    .line 18
    .line 19
    invoke-virtual {p0, v1}, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->decode$ReactAndroid(Lkotlin/jvm/functions/Function2;)V

    .line 20
    .line 21
    .line 22
    const/4 v4, 0x0

    .line 23
    const/16 v5, 0x3f

    .line 24
    .line 25
    const/4 v1, 0x0

    .line 26
    const/4 v2, 0x0

    .line 27
    const/4 v3, 0x0

    .line 28
    invoke-static/range {v0 .. v5}, Lp20;->F(Ljava/lang/Iterable;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;I)Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    const-string v0, "BATCHED UPDATE PROPS "

    .line 33
    .line 34
    invoke-virtual {v0, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    return-object p0
.end method
