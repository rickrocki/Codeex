.class public final Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;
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
    invoke-direct {p0}, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$commandToString(Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;I)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;->commandToString(I)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$putLength(Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;Lcom/facebook/react/bridge/JavaOnlyMap;Ljava/lang/String;ID)V
    .locals 0

    .line 1
    invoke-direct/range {p0 .. p5}, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;->putLength(Lcom/facebook/react/bridge/JavaOnlyMap;Ljava/lang/String;ID)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$transformCommandToString(Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;I)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem$Companion;->transformCommandToString(I)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final commandToString(I)Ljava/lang/String;
    .locals 0

    .line 1
    packed-switch p1, :pswitch_data_0

    .line 2
    .line 3
    .line 4
    packed-switch p1, :pswitch_data_1

    .line 5
    .line 6
    .line 7
    const-string p0, "Unknown animated prop command: "

    .line 8
    .line 9
    invoke-static {p1, p0}, Lkk;->d(ILjava/lang/String;)V

    .line 10
    .line 11
    .line 12
    const/4 p0, 0x0

    .line 13
    return-object p0

    .line 14
    :pswitch_0
    const-string p0, "outlineWidth"

    .line 15
    .line 16
    return-object p0

    .line 17
    :pswitch_1
    const-string p0, "outlineOffset"

    .line 18
    .line 19
    return-object p0

    .line 20
    :pswitch_2
    const-string p0, "outlineColor"

    .line 21
    .line 22
    return-object p0

    .line 23
    :pswitch_3
    const-string p0, "borderBlockEndColor"

    .line 24
    .line 25
    return-object p0

    .line 26
    :pswitch_4
    const-string p0, "borderBlockStartColor"

    .line 27
    .line 28
    return-object p0

    .line 29
    :pswitch_5
    const-string p0, "borderBlockColor"

    .line 30
    .line 31
    return-object p0

    .line 32
    :pswitch_6
    const-string p0, "borderEndColor"

    .line 33
    .line 34
    return-object p0

    .line 35
    :pswitch_7
    const-string p0, "borderStartColor"

    .line 36
    .line 37
    return-object p0

    .line 38
    :pswitch_8
    const-string p0, "borderRightColor"

    .line 39
    .line 40
    return-object p0

    .line 41
    :pswitch_9
    const-string p0, "borderLeftColor"

    .line 42
    .line 43
    return-object p0

    .line 44
    :pswitch_a
    const-string p0, "borderBottomColor"

    .line 45
    .line 46
    return-object p0

    .line 47
    :pswitch_b
    const-string p0, "borderTopColor"

    .line 48
    .line 49
    return-object p0

    .line 50
    :pswitch_c
    const-string p0, "borderColor"

    .line 51
    .line 52
    return-object p0

    .line 53
    :pswitch_d
    const-string p0, "borderEndEndRadius"

    .line 54
    .line 55
    return-object p0

    .line 56
    :pswitch_e
    const-string p0, "borderEndStartRadius"

    .line 57
    .line 58
    return-object p0

    .line 59
    :pswitch_f
    const-string p0, "borderStartEndRadius"

    .line 60
    .line 61
    return-object p0

    .line 62
    :pswitch_10
    const-string p0, "borderStartStartRadius"

    .line 63
    .line 64
    return-object p0

    .line 65
    :pswitch_11
    const-string p0, "borderBottomEndRadius"

    .line 66
    .line 67
    return-object p0

    .line 68
    :pswitch_12
    const-string p0, "borderBottomStartRadius"

    .line 69
    .line 70
    return-object p0

    .line 71
    :pswitch_13
    const-string p0, "borderBottomRightRadius"

    .line 72
    .line 73
    return-object p0

    .line 74
    :pswitch_14
    const-string p0, "borderBottomLeftRadius"

    .line 75
    .line 76
    return-object p0

    .line 77
    :pswitch_15
    const-string p0, "borderTopEndRadius"

    .line 78
    .line 79
    return-object p0

    .line 80
    :pswitch_16
    const-string p0, "borderTopStartRadius"

    .line 81
    .line 82
    return-object p0

    .line 83
    :pswitch_17
    const-string p0, "borderTopRightRadius"

    .line 84
    .line 85
    return-object p0

    .line 86
    :pswitch_18
    const-string p0, "borderTopLeftRadius"

    .line 87
    .line 88
    return-object p0

    .line 89
    :pswitch_19
    const-string p0, "borderRadius"

    .line 90
    .line 91
    return-object p0

    .line 92
    :pswitch_1a
    const-string p0, "shadowColor"

    .line 93
    .line 94
    return-object p0

    .line 95
    :pswitch_1b
    const-string p0, "placeholderTextColor"

    .line 96
    .line 97
    return-object p0

    .line 98
    :pswitch_1c
    const-string p0, "tintColor"

    .line 99
    .line 100
    return-object p0

    .line 101
    :pswitch_1d
    const-string p0, "color"

    .line 102
    .line 103
    return-object p0

    .line 104
    :pswitch_1e
    const-string p0, "backgroundColor"

    .line 105
    .line 106
    return-object p0

    .line 107
    :pswitch_1f
    const-string p0, "shadowRadius"

    .line 108
    .line 109
    return-object p0

    .line 110
    :pswitch_20
    const-string p0, "shadowOpacity"

    .line 111
    .line 112
    return-object p0

    .line 113
    :pswitch_21
    const-string p0, "zIndex"

    .line 114
    .line 115
    return-object p0

    .line 116
    :pswitch_22
    const-string p0, "elevation"

    .line 117
    .line 118
    return-object p0

    .line 119
    :pswitch_23
    const-string p0, "opacity"

    .line 120
    .line 121
    return-object p0

    .line 122
    nop

    .line 123
    :pswitch_data_0
    .packed-switch 0xa
        :pswitch_23
        :pswitch_22
        :pswitch_21
        :pswitch_20
        :pswitch_1f
        :pswitch_1e
        :pswitch_1d
        :pswitch_1c
        :pswitch_1b
        :pswitch_1a
        :pswitch_19
        :pswitch_18
        :pswitch_17
        :pswitch_16
        :pswitch_15
        :pswitch_14
        :pswitch_13
        :pswitch_12
        :pswitch_11
        :pswitch_10
        :pswitch_f
        :pswitch_e
        :pswitch_d
    .end packed-switch

    .line 124
    .line 125
    .line 126
    .line 127
    .line 128
    .line 129
    .line 130
    .line 131
    .line 132
    .line 133
    .line 134
    .line 135
    .line 136
    .line 137
    .line 138
    .line 139
    .line 140
    .line 141
    .line 142
    .line 143
    .line 144
    .line 145
    .line 146
    .line 147
    .line 148
    .line 149
    .line 150
    .line 151
    .line 152
    .line 153
    .line 154
    .line 155
    .line 156
    .line 157
    .line 158
    .line 159
    .line 160
    .line 161
    .line 162
    .line 163
    .line 164
    .line 165
    .line 166
    .line 167
    .line 168
    .line 169
    .line 170
    .line 171
    .line 172
    .line 173
    :pswitch_data_1
    .packed-switch 0x28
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

.method private final putLength(Lcom/facebook/react/bridge/JavaOnlyMap;Ljava/lang/String;ID)V
    .locals 0

    .line 1
    const/16 p0, 0xca

    .line 2
    .line 3
    if-eq p3, p0, :cond_1

    .line 4
    .line 5
    const/16 p0, 0xcb

    .line 6
    .line 7
    if-ne p3, p0, :cond_0

    .line 8
    .line 9
    new-instance p0, Ljava/lang/StringBuilder;

    .line 10
    .line 11
    invoke-direct {p0}, Ljava/lang/StringBuilder;-><init>()V

    .line 12
    .line 13
    .line 14
    invoke-virtual {p0, p4, p5}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    const-string p3, "%"

    .line 18
    .line 19
    invoke-virtual {p0, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    invoke-virtual {p1, p2, p0}, Lcom/facebook/react/bridge/JavaOnlyMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 27
    .line 28
    .line 29
    return-void

    .line 30
    :cond_0
    const-string p0, "Unknown length unit: "

    .line 31
    .line 32
    invoke-static {p3, p0}, Lkk;->d(ILjava/lang/String;)V

    .line 33
    .line 34
    .line 35
    return-void

    .line 36
    :cond_1
    invoke-virtual {p1, p2, p4, p5}, Lcom/facebook/react/bridge/JavaOnlyMap;->putDouble(Ljava/lang/String;D)V

    .line 37
    .line 38
    .line 39
    return-void
.end method

.method private final transformCommandToString(I)Ljava/lang/String;
    .locals 0

    .line 1
    packed-switch p1, :pswitch_data_0

    .line 2
    .line 3
    .line 4
    const-string p0, "Unknown animated prop command: "

    .line 5
    .line 6
    invoke-static {p1, p0}, Lkk;->d(ILjava/lang/String;)V

    .line 7
    .line 8
    .line 9
    const/4 p0, 0x0

    .line 10
    return-object p0

    .line 11
    :pswitch_0
    const-string p0, "perspective"

    .line 12
    .line 13
    return-object p0

    .line 14
    :pswitch_1
    const-string p0, "matrix"

    .line 15
    .line 16
    return-object p0

    .line 17
    :pswitch_2
    const-string p0, "skewY"

    .line 18
    .line 19
    return-object p0

    .line 20
    :pswitch_3
    const-string p0, "skewX"

    .line 21
    .line 22
    return-object p0

    .line 23
    :pswitch_4
    const-string p0, "rotateZ"

    .line 24
    .line 25
    return-object p0

    .line 26
    :pswitch_5
    const-string p0, "rotateY"

    .line 27
    .line 28
    return-object p0

    .line 29
    :pswitch_6
    const-string p0, "rotateX"

    .line 30
    .line 31
    return-object p0

    .line 32
    :pswitch_7
    const-string p0, "rotate"

    .line 33
    .line 34
    return-object p0

    .line 35
    :pswitch_8
    const-string p0, "scaleY"

    .line 36
    .line 37
    return-object p0

    .line 38
    :pswitch_9
    const-string p0, "scaleX"

    .line 39
    .line 40
    return-object p0

    .line 41
    :pswitch_a
    const-string p0, "scale"

    .line 42
    .line 43
    return-object p0

    .line 44
    :pswitch_b
    const-string p0, "translateY"

    .line 45
    .line 46
    return-object p0

    .line 47
    :pswitch_c
    const-string p0, "translateX"

    .line 48
    .line 49
    return-object p0

    .line 50
    nop

    .line 51
    :pswitch_data_0
    .packed-switch 0x64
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
