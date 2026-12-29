.class public Lcom/facebook/react/PackageList;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private application:Landroid/app/Application;

.field private mConfig:Lcom/facebook/react/shell/MainPackageConfig;

.field private reactNativeHost:Lcom/facebook/react/ReactNativeHost;


# direct methods
.method public constructor <init>(Landroid/app/Application;)V
    .locals 1

    const/4 v0, 0x0

    .line 12
    invoke-direct {p0, p1, v0}, Lcom/facebook/react/PackageList;-><init>(Landroid/app/Application;Lcom/facebook/react/shell/MainPackageConfig;)V

    return-void
.end method

.method public constructor <init>(Landroid/app/Application;Lcom/facebook/react/shell/MainPackageConfig;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    iput-object v0, p0, Lcom/facebook/react/PackageList;->reactNativeHost:Lcom/facebook/react/ReactNativeHost;

    .line 6
    .line 7
    iput-object p1, p0, Lcom/facebook/react/PackageList;->application:Landroid/app/Application;

    .line 8
    .line 9
    iput-object p2, p0, Lcom/facebook/react/PackageList;->mConfig:Lcom/facebook/react/shell/MainPackageConfig;

    .line 10
    .line 11
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/ReactNativeHost;)V
    .locals 1

    const/4 v0, 0x0

    .line 16
    invoke-direct {p0, p1, v0}, Lcom/facebook/react/PackageList;-><init>(Lcom/facebook/react/ReactNativeHost;Lcom/facebook/react/shell/MainPackageConfig;)V

    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/ReactNativeHost;Lcom/facebook/react/shell/MainPackageConfig;)V
    .locals 0

    .line 13
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 14
    iput-object p1, p0, Lcom/facebook/react/PackageList;->reactNativeHost:Lcom/facebook/react/ReactNativeHost;

    .line 15
    iput-object p2, p0, Lcom/facebook/react/PackageList;->mConfig:Lcom/facebook/react/shell/MainPackageConfig;

    return-void
.end method

.method private getApplication()Landroid/app/Application;
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/facebook/react/PackageList;->reactNativeHost:Lcom/facebook/react/ReactNativeHost;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    iget-object p0, p0, Lcom/facebook/react/PackageList;->application:Landroid/app/Application;

    .line 6
    .line 7
    return-object p0

    .line 8
    :cond_0
    invoke-virtual {v0}, Lcom/facebook/react/ReactNativeHost;->getApplication()Landroid/app/Application;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0
.end method

.method private getApplicationContext()Landroid/content/Context;
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/PackageList;->getApplication()Landroid/app/Application;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method

.method private getReactNativeHost()Lcom/facebook/react/ReactNativeHost;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/PackageList;->reactNativeHost:Lcom/facebook/react/ReactNativeHost;

    .line 2
    .line 3
    return-object p0
.end method

.method private getResources()Landroid/content/res/Resources;
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/PackageList;->getApplication()Landroid/app/Application;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method


# virtual methods
.method public getPackages()Ljava/util/ArrayList;
    .locals 25
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/ArrayList<",
            "Lcom/facebook/react/ReactPackage;",
            ">;"
        }
    .end annotation

    .line 1
    new-instance v0, Ljava/util/ArrayList;

    .line 2
    .line 3
    new-instance v1, Lcom/facebook/react/shell/MainReactPackage;

    .line 4
    .line 5
    move-object/from16 v2, p0

    .line 6
    .line 7
    iget-object v2, v2, Lcom/facebook/react/PackageList;->mConfig:Lcom/facebook/react/shell/MainPackageConfig;

    .line 8
    .line 9
    invoke-direct {v1, v2}, Lcom/facebook/react/shell/MainReactPackage;-><init>(Lcom/facebook/react/shell/MainPackageConfig;)V

    .line 10
    .line 11
    .line 12
    new-instance v2, Lcx1;

    .line 13
    .line 14
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 15
    .line 16
    .line 17
    new-instance v3, Lpb;

    .line 18
    .line 19
    const/4 v4, 0x0

    .line 20
    invoke-direct {v3, v4}, Lpb;-><init>(B)V

    .line 21
    .line 22
    .line 23
    new-instance v5, Lov1;

    .line 24
    .line 25
    invoke-direct {v5, v4}, Lov1;-><init>(B)V

    .line 26
    .line 27
    .line 28
    new-instance v6, Lov1;

    .line 29
    .line 30
    const/4 v7, 0x1

    .line 31
    invoke-direct {v6, v7}, Lov1;-><init>(B)V

    .line 32
    .line 33
    .line 34
    new-instance v8, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilPackage;

    .line 35
    .line 36
    invoke-direct {v8}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilPackage;-><init>()V

    .line 37
    .line 38
    .line 39
    new-instance v9, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextPackage;

    .line 40
    .line 41
    invoke-direct {v9}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextPackage;-><init>()V

    .line 42
    .line 43
    .line 44
    new-instance v10, Lcom/swmansion/gesturehandler/RNGestureHandlerPackage;

    .line 45
    .line 46
    invoke-direct {v10}, Lcom/swmansion/gesturehandler/RNGestureHandlerPackage;-><init>()V

    .line 47
    .line 48
    .line 49
    new-instance v11, Lcom/imagepicker/ImagePickerPackage;

    .line 50
    .line 51
    invoke-direct {v11}, Lcom/imagepicker/ImagePickerPackage;-><init>()V

    .line 52
    .line 53
    .line 54
    new-instance v12, Lcom/oblador/keychain/KeychainPackage;

    .line 55
    .line 56
    invoke-direct {v12}, Lcom/oblador/keychain/KeychainPackage;-><init>()V

    .line 57
    .line 58
    .line 59
    new-instance v13, Lbw1;

    .line 60
    .line 61
    invoke-direct {v13}, Lcom/facebook/react/BaseReactPackage;-><init>()V

    .line 62
    .line 63
    .line 64
    new-instance v14, Lpb;

    .line 65
    .line 66
    invoke-direct {v14, v7}, Lpb;-><init>(B)V

    .line 67
    .line 68
    .line 69
    new-instance v15, Lcom/zoontek/rnpermissions/RNPermissionsPackage;

    .line 70
    .line 71
    invoke-direct {v15}, Lcom/zoontek/rnpermissions/RNPermissionsPackage;-><init>()V

    .line 72
    .line 73
    .line 74
    new-instance v16, Lcom/swmansion/reanimated/ReanimatedPackage;

    .line 75
    .line 76
    invoke-direct/range {v16 .. v16}, Lcom/swmansion/reanimated/ReanimatedPackage;-><init>()V

    .line 77
    .line 78
    .line 79
    new-instance v17, Lcom/th3rdwave/safeareacontext/SafeAreaContextPackage;

    .line 80
    .line 81
    invoke-direct/range {v17 .. v17}, Lcom/th3rdwave/safeareacontext/SafeAreaContextPackage;-><init>()V

    .line 82
    .line 83
    .line 84
    new-instance v18, Lcom/horcrux/svg/SvgPackage;

    .line 85
    .line 86
    invoke-direct/range {v18 .. v18}, Lcom/horcrux/svg/SvgPackage;-><init>()V

    .line 87
    .line 88
    .line 89
    move/from16 p0, v4

    .line 90
    .line 91
    new-instance v4, Lpb;

    .line 92
    .line 93
    move/from16 v19, v7

    .line 94
    .line 95
    const/4 v7, 0x2

    .line 96
    invoke-direct {v4, v7}, Lpb;-><init>(B)V

    .line 97
    .line 98
    .line 99
    new-instance v20, Lq83;

    .line 100
    .line 101
    invoke-direct/range {v20 .. v20}, Lcom/facebook/react/BaseReactPackage;-><init>()V

    .line 102
    .line 103
    .line 104
    new-instance v21, Lp83;

    .line 105
    .line 106
    invoke-direct/range {v21 .. v21}, Lcom/facebook/react/BaseReactPackage;-><init>()V

    .line 107
    .line 108
    .line 109
    new-instance v22, Lcom/reactnativecommunity/webview/RNCWebViewPackage;

    .line 110
    .line 111
    invoke-direct/range {v22 .. v22}, Lcom/reactnativecommunity/webview/RNCWebViewPackage;-><init>()V

    .line 112
    .line 113
    .line 114
    new-instance v23, Lcom/swmansion/worklets/WorkletsPackage;

    .line 115
    .line 116
    invoke-direct/range {v23 .. v23}, Lcom/swmansion/worklets/WorkletsPackage;-><init>()V

    .line 117
    .line 118
    .line 119
    move/from16 v24, v7

    .line 120
    .line 121
    const/16 v7, 0x15

    .line 122
    .line 123
    new-array v7, v7, [Lcom/facebook/react/ReactPackage;

    .line 124
    .line 125
    aput-object v1, v7, p0

    .line 126
    .line 127
    aput-object v2, v7, v19

    .line 128
    .line 129
    aput-object v3, v7, v24

    .line 130
    .line 131
    const/4 v1, 0x3

    .line 132
    aput-object v5, v7, v1

    .line 133
    .line 134
    const/4 v1, 0x4

    .line 135
    aput-object v6, v7, v1

    .line 136
    .line 137
    const/4 v1, 0x5

    .line 138
    aput-object v8, v7, v1

    .line 139
    .line 140
    const/4 v1, 0x6

    .line 141
    aput-object v9, v7, v1

    .line 142
    .line 143
    const/4 v1, 0x7

    .line 144
    aput-object v10, v7, v1

    .line 145
    .line 146
    const/16 v1, 0x8

    .line 147
    .line 148
    aput-object v11, v7, v1

    .line 149
    .line 150
    const/16 v1, 0x9

    .line 151
    .line 152
    aput-object v12, v7, v1

    .line 153
    .line 154
    const/16 v1, 0xa

    .line 155
    .line 156
    aput-object v13, v7, v1

    .line 157
    .line 158
    const/16 v1, 0xb

    .line 159
    .line 160
    aput-object v14, v7, v1

    .line 161
    .line 162
    const/16 v1, 0xc

    .line 163
    .line 164
    aput-object v15, v7, v1

    .line 165
    .line 166
    const/16 v1, 0xd

    .line 167
    .line 168
    aput-object v16, v7, v1

    .line 169
    .line 170
    const/16 v1, 0xe

    .line 171
    .line 172
    aput-object v17, v7, v1

    .line 173
    .line 174
    const/16 v1, 0xf

    .line 175
    .line 176
    aput-object v18, v7, v1

    .line 177
    .line 178
    const/16 v1, 0x10

    .line 179
    .line 180
    aput-object v4, v7, v1

    .line 181
    .line 182
    const/16 v1, 0x11

    .line 183
    .line 184
    aput-object v20, v7, v1

    .line 185
    .line 186
    const/16 v1, 0x12

    .line 187
    .line 188
    aput-object v21, v7, v1

    .line 189
    .line 190
    const/16 v1, 0x13

    .line 191
    .line 192
    aput-object v22, v7, v1

    .line 193
    .line 194
    const/16 v1, 0x14

    .line 195
    .line 196
    aput-object v23, v7, v1

    .line 197
    .line 198
    invoke-static {v7}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 199
    .line 200
    .line 201
    move-result-object v1

    .line 202
    invoke-direct {v0, v1}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 203
    .line 204
    .line 205
    return-object v0
.end method
