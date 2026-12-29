.class public final Lcom/facebook/react/fabric/mounting/mountitems/FabricNameComponentMapping;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lcom/facebook/react/fabric/mounting/mountitems/FabricNameComponentMapping;

.field private static final componentNames:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 20

    .line 1
    new-instance v0, Lcom/facebook/react/fabric/mounting/mountitems/FabricNameComponentMapping;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/fabric/mounting/mountitems/FabricNameComponentMapping;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/react/fabric/mounting/mountitems/FabricNameComponentMapping;->INSTANCE:Lcom/facebook/react/fabric/mounting/mountitems/FabricNameComponentMapping;

    .line 7
    .line 8
    new-instance v1, Li12;

    .line 9
    .line 10
    const-string v0, "View"

    .line 11
    .line 12
    const-string v2, "RCTView"

    .line 13
    .line 14
    invoke-direct {v1, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 15
    .line 16
    .line 17
    new-instance v2, Li12;

    .line 18
    .line 19
    const-string v0, "Image"

    .line 20
    .line 21
    const-string v3, "RCTImageView"

    .line 22
    .line 23
    invoke-direct {v2, v0, v3}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 24
    .line 25
    .line 26
    new-instance v3, Li12;

    .line 27
    .line 28
    const-string v0, "ScrollView"

    .line 29
    .line 30
    const-string v4, "RCTScrollView"

    .line 31
    .line 32
    invoke-direct {v3, v0, v4}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 33
    .line 34
    .line 35
    new-instance v4, Li12;

    .line 36
    .line 37
    const-string v0, "Slider"

    .line 38
    .line 39
    const-string v5, "RCTSlider"

    .line 40
    .line 41
    invoke-direct {v4, v0, v5}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 42
    .line 43
    .line 44
    new-instance v5, Li12;

    .line 45
    .line 46
    const-string v0, "ModalHostView"

    .line 47
    .line 48
    const-string v6, "RCTModalHostView"

    .line 49
    .line 50
    invoke-direct {v5, v0, v6}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 51
    .line 52
    .line 53
    new-instance v6, Li12;

    .line 54
    .line 55
    const-string v0, "Paragraph"

    .line 56
    .line 57
    const-string v7, "RCTText"

    .line 58
    .line 59
    invoke-direct {v6, v0, v7}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 60
    .line 61
    .line 62
    new-instance v0, Li12;

    .line 63
    .line 64
    const-string v8, "SelectableParagraph"

    .line 65
    .line 66
    const-string v9, "RCTSelectableText"

    .line 67
    .line 68
    invoke-direct {v0, v8, v9}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 69
    .line 70
    .line 71
    new-instance v8, Li12;

    .line 72
    .line 73
    const-string v9, "Text"

    .line 74
    .line 75
    invoke-direct {v8, v9, v7}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 76
    .line 77
    .line 78
    new-instance v9, Li12;

    .line 79
    .line 80
    const-string v7, "RawText"

    .line 81
    .line 82
    const-string v10, "RCTRawText"

    .line 83
    .line 84
    invoke-direct {v9, v7, v10}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 85
    .line 86
    .line 87
    new-instance v10, Li12;

    .line 88
    .line 89
    const-string v7, "ActivityIndicatorView"

    .line 90
    .line 91
    const-string v11, "AndroidProgressBar"

    .line 92
    .line 93
    invoke-direct {v10, v7, v11}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 94
    .line 95
    .line 96
    new-instance v11, Li12;

    .line 97
    .line 98
    const-string v7, "ShimmeringView"

    .line 99
    .line 100
    const-string v12, "RKShimmeringView"

    .line 101
    .line 102
    invoke-direct {v11, v7, v12}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 103
    .line 104
    .line 105
    new-instance v12, Li12;

    .line 106
    .line 107
    const-string v7, "TemplateView"

    .line 108
    .line 109
    const-string v13, "RCTTemplateView"

    .line 110
    .line 111
    invoke-direct {v12, v7, v13}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 112
    .line 113
    .line 114
    new-instance v13, Li12;

    .line 115
    .line 116
    const-string v7, "AxialGradientView"

    .line 117
    .line 118
    const-string v14, "RCTAxialGradientView"

    .line 119
    .line 120
    invoke-direct {v13, v7, v14}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 121
    .line 122
    .line 123
    new-instance v14, Li12;

    .line 124
    .line 125
    const-string v7, "Video"

    .line 126
    .line 127
    const-string v15, "RCTVideo"

    .line 128
    .line 129
    invoke-direct {v14, v7, v15}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 130
    .line 131
    .line 132
    new-instance v15, Li12;

    .line 133
    .line 134
    const-string v7, "Map"

    .line 135
    .line 136
    move-object/from16 v16, v0

    .line 137
    .line 138
    const-string v0, "RCTMap"

    .line 139
    .line 140
    invoke-direct {v15, v7, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 141
    .line 142
    .line 143
    new-instance v0, Li12;

    .line 144
    .line 145
    const-string v7, "WebView"

    .line 146
    .line 147
    move-object/from16 v17, v1

    .line 148
    .line 149
    const-string v1, "RCTWebView"

    .line 150
    .line 151
    invoke-direct {v0, v7, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 152
    .line 153
    .line 154
    new-instance v1, Li12;

    .line 155
    .line 156
    const-string v7, "Keyframes"

    .line 157
    .line 158
    move-object/from16 v18, v0

    .line 159
    .line 160
    const-string v0, "RCTKeyframes"

    .line 161
    .line 162
    invoke-direct {v1, v7, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 163
    .line 164
    .line 165
    new-instance v0, Li12;

    .line 166
    .line 167
    const-string v7, "ImpressionTrackingView"

    .line 168
    .line 169
    move-object/from16 v19, v1

    .line 170
    .line 171
    const-string v1, "RCTImpressionTrackingView"

    .line 172
    .line 173
    invoke-direct {v0, v7, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 174
    .line 175
    .line 176
    move-object/from16 v7, v16

    .line 177
    .line 178
    move-object/from16 v1, v17

    .line 179
    .line 180
    move-object/from16 v16, v18

    .line 181
    .line 182
    move-object/from16 v17, v19

    .line 183
    .line 184
    move-object/from16 v18, v0

    .line 185
    .line 186
    filled-new-array/range {v1 .. v18}, [Li12;

    .line 187
    .line 188
    .line 189
    move-result-object v0

    .line 190
    invoke-static {v0}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 191
    .line 192
    .line 193
    move-result-object v0

    .line 194
    sput-object v0, Lcom/facebook/react/fabric/mounting/mountitems/FabricNameComponentMapping;->componentNames:Ljava/util/Map;

    .line 195
    .line 196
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

.method public static final getFabricComponentName(Ljava/lang/String;)Ljava/lang/String;
    .locals 1

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/facebook/react/fabric/mounting/mountitems/FabricNameComponentMapping;->componentNames:Ljava/util/Map;

    .line 5
    .line 6
    invoke-interface {v0, p0}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    check-cast v0, Ljava/lang/String;

    .line 11
    .line 12
    if-nez v0, :cond_0

    .line 13
    .line 14
    return-object p0

    .line 15
    :cond_0
    return-object v0
.end method
