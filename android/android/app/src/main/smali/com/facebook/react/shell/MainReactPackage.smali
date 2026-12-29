.class public final Lcom/facebook/react/shell/MainReactPackage;
.super Lcom/facebook/react/BaseReactPackage;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/ViewManagerOnDemandReactPackage;


# instance fields
.field private final config:Lcom/facebook/react/shell/MainPackageConfig;

.field private final viewManagersMap:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/facebook/react/bridge/ModuleSpec;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>()V
    .locals 2

    .line 328
    const/4 v0, 0x0

    const/4 v1, 0x1

    invoke-direct {p0, v0, v1, v0}, Lcom/facebook/react/shell/MainReactPackage;-><init>(Lcom/facebook/react/shell/MainPackageConfig;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/shell/MainPackageConfig;)V
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/BaseReactPackage;-><init>()V

    .line 4
    .line 5
    .line 6
    move-object/from16 v1, p1

    .line 7
    .line 8
    iput-object v1, v0, Lcom/facebook/react/shell/MainReactPackage;->config:Lcom/facebook/react/shell/MainPackageConfig;

    .line 9
    .line 10
    sget-object v1, Lcom/facebook/react/bridge/ModuleSpec;->Companion:Lcom/facebook/react/bridge/ModuleSpec$Companion;

    .line 11
    .line 12
    new-instance v2, Lw41;

    .line 13
    .line 14
    const/16 v3, 0xe

    .line 15
    .line 16
    invoke-direct {v2, v3}, Lw41;-><init>(B)V

    .line 17
    .line 18
    .line 19
    invoke-virtual {v1, v2}, Lcom/facebook/react/bridge/ModuleSpec$Companion;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 20
    .line 21
    .line 22
    move-result-object v2

    .line 23
    new-instance v3, Li12;

    .line 24
    .line 25
    const-string v4, "AndroidDrawerLayout"

    .line 26
    .line 27
    invoke-direct {v3, v4, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 28
    .line 29
    .line 30
    new-instance v2, Lw41;

    .line 31
    .line 32
    const/16 v4, 0x15

    .line 33
    .line 34
    invoke-direct {v2, v4}, Lw41;-><init>(B)V

    .line 35
    .line 36
    .line 37
    invoke-virtual {v1, v2}, Lcom/facebook/react/bridge/ModuleSpec$Companion;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 38
    .line 39
    .line 40
    move-result-object v2

    .line 41
    new-instance v4, Li12;

    .line 42
    .line 43
    const-string v5, "AndroidHorizontalScrollView"

    .line 44
    .line 45
    invoke-direct {v4, v5, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 46
    .line 47
    .line 48
    new-instance v2, Lw41;

    .line 49
    .line 50
    const/16 v5, 0x16

    .line 51
    .line 52
    invoke-direct {v2, v5}, Lw41;-><init>(B)V

    .line 53
    .line 54
    .line 55
    invoke-virtual {v1, v2}, Lcom/facebook/react/bridge/ModuleSpec$Companion;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 56
    .line 57
    .line 58
    move-result-object v2

    .line 59
    new-instance v5, Li12;

    .line 60
    .line 61
    const-string v6, "AndroidHorizontalScrollContentView"

    .line 62
    .line 63
    invoke-direct {v5, v6, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 64
    .line 65
    .line 66
    new-instance v2, Lw41;

    .line 67
    .line 68
    const/4 v6, 0x7

    .line 69
    invoke-direct {v2, v6}, Lw41;-><init>(B)V

    .line 70
    .line 71
    .line 72
    invoke-virtual {v1, v2}, Lcom/facebook/react/bridge/ModuleSpec$Companion;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 73
    .line 74
    .line 75
    move-result-object v2

    .line 76
    new-instance v6, Li12;

    .line 77
    .line 78
    const-string v7, "AndroidProgressBar"

    .line 79
    .line 80
    invoke-direct {v6, v7, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 81
    .line 82
    .line 83
    new-instance v2, Lw41;

    .line 84
    .line 85
    const/16 v7, 0x8

    .line 86
    .line 87
    invoke-direct {v2, v7}, Lw41;-><init>(B)V

    .line 88
    .line 89
    .line 90
    invoke-virtual {v1, v2}, Lcom/facebook/react/bridge/ModuleSpec$Companion;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 91
    .line 92
    .line 93
    move-result-object v2

    .line 94
    new-instance v7, Li12;

    .line 95
    .line 96
    const-string v8, "RCTSafeAreaView"

    .line 97
    .line 98
    invoke-direct {v7, v8, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 99
    .line 100
    .line 101
    new-instance v2, Lw41;

    .line 102
    .line 103
    const/16 v8, 0x9

    .line 104
    .line 105
    invoke-direct {v2, v8}, Lw41;-><init>(B)V

    .line 106
    .line 107
    .line 108
    invoke-virtual {v1, v2}, Lcom/facebook/react/bridge/ModuleSpec$Companion;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 109
    .line 110
    .line 111
    move-result-object v2

    .line 112
    new-instance v8, Li12;

    .line 113
    .line 114
    const-string v9, "RCTScrollView"

    .line 115
    .line 116
    invoke-direct {v8, v9, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 117
    .line 118
    .line 119
    new-instance v2, Lw41;

    .line 120
    .line 121
    const/16 v9, 0xa

    .line 122
    .line 123
    invoke-direct {v2, v9}, Lw41;-><init>(B)V

    .line 124
    .line 125
    .line 126
    invoke-virtual {v1, v2}, Lcom/facebook/react/bridge/ModuleSpec$Companion;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 127
    .line 128
    .line 129
    move-result-object v2

    .line 130
    new-instance v9, Li12;

    .line 131
    .line 132
    const-string v10, "AndroidSwitch"

    .line 133
    .line 134
    invoke-direct {v9, v10, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 135
    .line 136
    .line 137
    new-instance v2, Lw41;

    .line 138
    .line 139
    const/16 v10, 0xb

    .line 140
    .line 141
    invoke-direct {v2, v10}, Lw41;-><init>(B)V

    .line 142
    .line 143
    .line 144
    invoke-virtual {v1, v2}, Lcom/facebook/react/bridge/ModuleSpec$Companion;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 145
    .line 146
    .line 147
    move-result-object v2

    .line 148
    new-instance v10, Li12;

    .line 149
    .line 150
    const-string v11, "AndroidSwipeRefreshLayout"

    .line 151
    .line 152
    invoke-direct {v10, v11, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 153
    .line 154
    .line 155
    new-instance v2, Lw41;

    .line 156
    .line 157
    const/16 v11, 0xc

    .line 158
    .line 159
    invoke-direct {v2, v11}, Lw41;-><init>(B)V

    .line 160
    .line 161
    .line 162
    invoke-virtual {v1, v2}, Lcom/facebook/react/bridge/ModuleSpec$Companion;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 163
    .line 164
    .line 165
    move-result-object v2

    .line 166
    new-instance v11, Li12;

    .line 167
    .line 168
    const-string v12, "RCTImageView"

    .line 169
    .line 170
    invoke-direct {v11, v12, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 171
    .line 172
    .line 173
    new-instance v2, Lw41;

    .line 174
    .line 175
    const/16 v12, 0xd

    .line 176
    .line 177
    invoke-direct {v2, v12}, Lw41;-><init>(B)V

    .line 178
    .line 179
    .line 180
    invoke-virtual {v1, v2}, Lcom/facebook/react/bridge/ModuleSpec$Companion;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 181
    .line 182
    .line 183
    move-result-object v2

    .line 184
    new-instance v12, Li12;

    .line 185
    .line 186
    const-string v13, "RCTModalHostView"

    .line 187
    .line 188
    invoke-direct {v12, v13, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 189
    .line 190
    .line 191
    new-instance v2, Lw41;

    .line 192
    .line 193
    const/16 v13, 0xf

    .line 194
    .line 195
    invoke-direct {v2, v13}, Lw41;-><init>(B)V

    .line 196
    .line 197
    .line 198
    invoke-virtual {v1, v2}, Lcom/facebook/react/bridge/ModuleSpec$Companion;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 199
    .line 200
    .line 201
    move-result-object v2

    .line 202
    new-instance v13, Li12;

    .line 203
    .line 204
    const-string v14, "AndroidTextInput"

    .line 205
    .line 206
    invoke-direct {v13, v14, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 207
    .line 208
    .line 209
    new-instance v2, Lw41;

    .line 210
    .line 211
    const/16 v14, 0x10

    .line 212
    .line 213
    invoke-direct {v2, v14}, Lw41;-><init>(B)V

    .line 214
    .line 215
    .line 216
    invoke-virtual {v1, v2}, Lcom/facebook/react/bridge/ModuleSpec$Companion;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 217
    .line 218
    .line 219
    move-result-object v2

    .line 220
    new-instance v14, Li12;

    .line 221
    .line 222
    const-string v15, "RCTText"

    .line 223
    .line 224
    invoke-direct {v14, v15, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 225
    .line 226
    .line 227
    new-instance v2, Lw41;

    .line 228
    .line 229
    const/16 v15, 0x11

    .line 230
    .line 231
    invoke-direct {v2, v15}, Lw41;-><init>(B)V

    .line 232
    .line 233
    .line 234
    invoke-virtual {v1, v2}, Lcom/facebook/react/bridge/ModuleSpec$Companion;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 235
    .line 236
    .line 237
    move-result-object v2

    .line 238
    new-instance v15, Li12;

    .line 239
    .line 240
    move-object/from16 p1, v3

    .line 241
    .line 242
    const-string v3, "RCTSelectableText"

    .line 243
    .line 244
    invoke-direct {v15, v3, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 245
    .line 246
    .line 247
    new-instance v2, Lw41;

    .line 248
    .line 249
    const/16 v3, 0x12

    .line 250
    .line 251
    invoke-direct {v2, v3}, Lw41;-><init>(B)V

    .line 252
    .line 253
    .line 254
    invoke-virtual {v1, v2}, Lcom/facebook/react/bridge/ModuleSpec$Companion;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 255
    .line 256
    .line 257
    move-result-object v2

    .line 258
    new-instance v3, Li12;

    .line 259
    .line 260
    move-object/from16 v16, v4

    .line 261
    .line 262
    const-string v4, "RCTView"

    .line 263
    .line 264
    invoke-direct {v3, v4, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 265
    .line 266
    .line 267
    new-instance v2, Lw41;

    .line 268
    .line 269
    const/16 v4, 0x13

    .line 270
    .line 271
    invoke-direct {v2, v4}, Lw41;-><init>(B)V

    .line 272
    .line 273
    .line 274
    invoke-virtual {v1, v2}, Lcom/facebook/react/bridge/ModuleSpec$Companion;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 275
    .line 276
    .line 277
    move-result-object v2

    .line 278
    new-instance v4, Li12;

    .line 279
    .line 280
    move-object/from16 v17, v3

    .line 281
    .line 282
    const-string v3, "VirtualView"

    .line 283
    .line 284
    invoke-direct {v4, v3, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 285
    .line 286
    .line 287
    new-instance v2, Lw41;

    .line 288
    .line 289
    const/16 v3, 0x14

    .line 290
    .line 291
    invoke-direct {v2, v3}, Lw41;-><init>(B)V

    .line 292
    .line 293
    .line 294
    invoke-virtual {v1, v2}, Lcom/facebook/react/bridge/ModuleSpec$Companion;->viewManagerSpec(Ljavax/inject/Provider;)Lcom/facebook/react/bridge/ModuleSpec;

    .line 295
    .line 296
    .line 297
    move-result-object v1

    .line 298
    new-instance v2, Li12;

    .line 299
    .line 300
    const-string v3, "UnimplementedNativeView"

    .line 301
    .line 302
    invoke-direct {v2, v3, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 303
    .line 304
    .line 305
    move-object/from16 v3, v17

    .line 306
    .line 307
    move-object/from16 v17, v4

    .line 308
    .line 309
    move-object/from16 v4, v16

    .line 310
    .line 311
    move-object/from16 v16, v3

    .line 312
    .line 313
    move-object/from16 v3, p1

    .line 314
    .line 315
    move-object/from16 v18, v2

    .line 316
    .line 317
    filled-new-array/range {v3 .. v18}, [Li12;

    .line 318
    .line 319
    .line 320
    move-result-object v1

    .line 321
    invoke-static {v1}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 322
    .line 323
    .line 324
    move-result-object v1

    .line 325
    iput-object v1, v0, Lcom/facebook/react/shell/MainReactPackage;->viewManagersMap:Ljava/util/Map;

    .line 326
    .line 327
    return-void
.end method

.method public synthetic constructor <init>(Lcom/facebook/react/shell/MainPackageConfig;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    and-int/lit8 p2, p2, 0x1

    if-eqz p2, :cond_0

    const/4 p1, 0x0

    .line 329
    :cond_0
    invoke-direct {p0, p1}, Lcom/facebook/react/shell/MainReactPackage;-><init>(Lcom/facebook/react/shell/MainPackageConfig;)V

    return-void
.end method

.method public static synthetic a()Lcom/facebook/react/bridge/NativeModule;
    .locals 1

    .line 1
    invoke-static {}, Lcom/facebook/react/shell/MainReactPackage;->viewManagersMap$lambda$9()Lcom/facebook/react/bridge/NativeModule;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method public static synthetic b()Lcom/facebook/react/bridge/NativeModule;
    .locals 1

    .line 1
    invoke-static {}, Lcom/facebook/react/shell/MainReactPackage;->viewManagersMap$lambda$12()Lcom/facebook/react/bridge/NativeModule;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method public static synthetic c()Lcom/facebook/react/bridge/NativeModule;
    .locals 1

    .line 1
    invoke-static {}, Lcom/facebook/react/shell/MainReactPackage;->viewManagersMap$lambda$15()Lcom/facebook/react/bridge/NativeModule;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method public static synthetic d()Lcom/facebook/react/bridge/NativeModule;
    .locals 1

    .line 1
    invoke-static {}, Lcom/facebook/react/shell/MainReactPackage;->viewManagersMap$lambda$2()Lcom/facebook/react/bridge/NativeModule;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method public static synthetic e()Lcom/facebook/react/bridge/NativeModule;
    .locals 1

    .line 1
    invoke-static {}, Lcom/facebook/react/shell/MainReactPackage;->viewManagersMap$lambda$5()Lcom/facebook/react/bridge/NativeModule;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method public static synthetic f()Lcom/facebook/react/bridge/NativeModule;
    .locals 1

    .line 1
    invoke-static {}, Lcom/facebook/react/shell/MainReactPackage;->viewManagersMap$lambda$10()Lcom/facebook/react/bridge/NativeModule;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method private final fallbackForMissingClass()Lcom/facebook/react/module/model/ReactModuleInfoProvider;
    .locals 26

    .line 1
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->cxxNativeAnimatedEnabled()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    move-object v15, v1

    .line 9
    goto :goto_0

    .line 10
    :cond_0
    const-class v0, Lcom/facebook/react/animated/NativeAnimatedModule;

    .line 11
    .line 12
    move-object v15, v0

    .line 13
    :goto_0
    const-class v24, Lcom/facebook/react/modules/vibration/VibrationModule;

    .line 14
    .line 15
    const-class v25, Lcom/facebook/react/modules/websocket/WebSocketModule;

    .line 16
    .line 17
    const-class v2, Lcom/facebook/react/modules/accessibilityinfo/AccessibilityInfoModule;

    .line 18
    .line 19
    const-class v3, Lcom/facebook/react/modules/appearance/AppearanceModule;

    .line 20
    .line 21
    const-class v4, Lcom/facebook/react/modules/appstate/AppStateModule;

    .line 22
    .line 23
    const-class v5, Lcom/facebook/react/modules/blob/BlobModule;

    .line 24
    .line 25
    const-class v6, Lcom/facebook/react/modules/devloading/DevLoadingModule;

    .line 26
    .line 27
    const-class v7, Lcom/facebook/react/modules/blob/FileReaderModule;

    .line 28
    .line 29
    const-class v8, Lcom/facebook/react/modules/clipboard/ClipboardModule;

    .line 30
    .line 31
    const-class v9, Lcom/facebook/react/modules/dialog/DialogModule;

    .line 32
    .line 33
    const-class v10, Lcom/facebook/react/modules/fresco/FrescoModule;

    .line 34
    .line 35
    const-class v11, Lcom/facebook/react/modules/i18nmanager/I18nManagerModule;

    .line 36
    .line 37
    const-class v12, Lcom/facebook/react/modules/image/ImageLoaderModule;

    .line 38
    .line 39
    const-class v13, Lcom/facebook/react/modules/camera/ImageStoreManager;

    .line 40
    .line 41
    const-class v14, Lcom/facebook/react/modules/intent/IntentModule;

    .line 42
    .line 43
    const-class v16, Lcom/facebook/react/modules/network/NetworkingModule;

    .line 44
    .line 45
    const-class v17, Lcom/facebook/react/modules/permissions/PermissionsModule;

    .line 46
    .line 47
    const-class v18, Lcom/facebook/react/modules/reactdevtoolssettings/ReactDevToolsSettingsManagerModule;

    .line 48
    .line 49
    const-class v19, Lcom/facebook/react/modules/devtoolsruntimesettings/ReactDevToolsRuntimeSettingsModule;

    .line 50
    .line 51
    const-class v20, Lcom/facebook/react/modules/share/ShareModule;

    .line 52
    .line 53
    const-class v21, Lcom/facebook/react/modules/statusbar/StatusBarModule;

    .line 54
    .line 55
    const-class v22, Lcom/facebook/react/modules/sound/SoundManagerModule;

    .line 56
    .line 57
    const-class v23, Lcom/facebook/react/modules/toast/ToastModule;

    .line 58
    .line 59
    filled-new-array/range {v2 .. v25}, [Ljava/lang/Class;

    .line 60
    .line 61
    .line 62
    move-result-object v0

    .line 63
    invoke-static {v0}, Lbb;->t([Ljava/lang/Object;)Ljava/util/ArrayList;

    .line 64
    .line 65
    .line 66
    move-result-object v0

    .line 67
    const/4 v2, 0x0

    .line 68
    new-array v3, v2, [Ljava/lang/Class;

    .line 69
    .line 70
    invoke-virtual {v0, v3}, Ljava/util/ArrayList;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 71
    .line 72
    .line 73
    move-result-object v0

    .line 74
    check-cast v0, [Ljava/lang/Class;

    .line 75
    .line 76
    new-instance v3, Ljava/util/ArrayList;

    .line 77
    .line 78
    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 79
    .line 80
    .line 81
    array-length v4, v0

    .line 82
    move v5, v2

    .line 83
    :goto_1
    const-class v6, Lcom/facebook/react/module/annotations/ReactModule;

    .line 84
    .line 85
    if-ge v5, v4, :cond_2

    .line 86
    .line 87
    aget-object v7, v0, v5

    .line 88
    .line 89
    invoke-virtual {v7, v6}, Ljava/lang/Class;->isAnnotationPresent(Ljava/lang/Class;)Z

    .line 90
    .line 91
    .line 92
    move-result v6

    .line 93
    if-eqz v6, :cond_1

    .line 94
    .line 95
    invoke-virtual {v3, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 96
    .line 97
    .line 98
    :cond_1
    add-int/lit8 v5, v5, 0x1

    .line 99
    .line 100
    goto :goto_1

    .line 101
    :cond_2
    const/16 v0, 0xa

    .line 102
    .line 103
    invoke-static {v3, v0}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 104
    .line 105
    .line 106
    move-result v0

    .line 107
    invoke-static {v0}, Lfp1;->d(I)I

    .line 108
    .line 109
    .line 110
    move-result v0

    .line 111
    const/16 v4, 0x10

    .line 112
    .line 113
    if-ge v0, v4, :cond_3

    .line 114
    .line 115
    move v0, v4

    .line 116
    :cond_3
    new-instance v4, Ljava/util/LinkedHashMap;

    .line 117
    .line 118
    invoke-direct {v4, v0}, Ljava/util/LinkedHashMap;-><init>(I)V

    .line 119
    .line 120
    .line 121
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 122
    .line 123
    .line 124
    move-result v0

    .line 125
    :goto_2
    if-ge v2, v0, :cond_5

    .line 126
    .line 127
    invoke-virtual {v3, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 128
    .line 129
    .line 130
    move-result-object v5

    .line 131
    add-int/lit8 v2, v2, 0x1

    .line 132
    .line 133
    check-cast v5, Ljava/lang/Class;

    .line 134
    .line 135
    invoke-virtual {v5, v6}, Ljava/lang/Class;->getAnnotation(Ljava/lang/Class;)Ljava/lang/annotation/Annotation;

    .line 136
    .line 137
    .line 138
    move-result-object v7

    .line 139
    if-eqz v7, :cond_4

    .line 140
    .line 141
    check-cast v7, Lcom/facebook/react/module/annotations/ReactModule;

    .line 142
    .line 143
    invoke-interface {v7}, Lcom/facebook/react/module/annotations/ReactModule;->name()Ljava/lang/String;

    .line 144
    .line 145
    .line 146
    move-result-object v8

    .line 147
    new-instance v9, Lcom/facebook/react/module/model/ReactModuleInfo;

    .line 148
    .line 149
    invoke-interface {v7}, Lcom/facebook/react/module/annotations/ReactModule;->name()Ljava/lang/String;

    .line 150
    .line 151
    .line 152
    move-result-object v10

    .line 153
    invoke-virtual {v5}, Ljava/lang/Class;->getName()Ljava/lang/String;

    .line 154
    .line 155
    .line 156
    move-result-object v11

    .line 157
    invoke-interface {v7}, Lcom/facebook/react/module/annotations/ReactModule;->canOverrideExistingModule()Z

    .line 158
    .line 159
    .line 160
    move-result v12

    .line 161
    invoke-interface {v7}, Lcom/facebook/react/module/annotations/ReactModule;->needsEagerInit()Z

    .line 162
    .line 163
    .line 164
    move-result v13

    .line 165
    invoke-interface {v7}, Lcom/facebook/react/module/annotations/ReactModule;->isCxxModule()Z

    .line 166
    .line 167
    .line 168
    move-result v14

    .line 169
    sget-object v7, Lcom/facebook/react/module/model/ReactModuleInfo;->Companion:Lcom/facebook/react/module/model/ReactModuleInfo$Companion;

    .line 170
    .line 171
    invoke-virtual {v7, v5}, Lcom/facebook/react/module/model/ReactModuleInfo$Companion;->classIsTurboModule(Ljava/lang/Class;)Z

    .line 172
    .line 173
    .line 174
    move-result v15

    .line 175
    invoke-direct/range {v9 .. v15}, Lcom/facebook/react/module/model/ReactModuleInfo;-><init>(Ljava/lang/String;Ljava/lang/String;ZZZZ)V

    .line 176
    .line 177
    .line 178
    invoke-interface {v4, v8, v9}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 179
    .line 180
    .line 181
    goto :goto_2

    .line 182
    :cond_4
    const-string v0, "Required value was null."

    .line 183
    .line 184
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 185
    .line 186
    .line 187
    return-object v1

    .line 188
    :cond_5
    new-instance v0, La70;

    .line 189
    .line 190
    const/4 v1, 0x3

    .line 191
    invoke-direct {v0, v4, v1}, La70;-><init>(Ljava/util/HashMap;B)V

    .line 192
    .line 193
    .line 194
    return-object v0
.end method

.method private static final fallbackForMissingClass$lambda$2(Ljava/util/Map;)Ljava/util/Map;
    .locals 0

    .line 1
    return-object p0
.end method

.method public static synthetic g()Lcom/facebook/react/bridge/NativeModule;
    .locals 1

    .line 1
    invoke-static {}, Lcom/facebook/react/shell/MainReactPackage;->viewManagersMap$lambda$0()Lcom/facebook/react/bridge/NativeModule;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method public static synthetic getViewManagersMap$annotations()V
    .locals 0

    .line 1
    return-void
.end method

.method public static synthetic h()Lcom/facebook/react/bridge/NativeModule;
    .locals 1

    .line 1
    invoke-static {}, Lcom/facebook/react/shell/MainReactPackage;->viewManagersMap$lambda$1()Lcom/facebook/react/bridge/NativeModule;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method public static synthetic i()Lcom/facebook/react/bridge/NativeModule;
    .locals 1

    .line 1
    invoke-static {}, Lcom/facebook/react/shell/MainReactPackage;->viewManagersMap$lambda$14()Lcom/facebook/react/bridge/NativeModule;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method public static synthetic j()Lcom/facebook/react/bridge/NativeModule;
    .locals 1

    .line 1
    invoke-static {}, Lcom/facebook/react/shell/MainReactPackage;->viewManagersMap$lambda$6()Lcom/facebook/react/bridge/NativeModule;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method public static synthetic k()Lcom/facebook/react/bridge/NativeModule;
    .locals 1

    .line 1
    invoke-static {}, Lcom/facebook/react/shell/MainReactPackage;->viewManagersMap$lambda$3()Lcom/facebook/react/bridge/NativeModule;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method public static synthetic l()Lcom/facebook/react/bridge/NativeModule;
    .locals 1

    .line 1
    invoke-static {}, Lcom/facebook/react/shell/MainReactPackage;->viewManagersMap$lambda$7()Lcom/facebook/react/bridge/NativeModule;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method public static synthetic m()Lcom/facebook/react/bridge/NativeModule;
    .locals 1

    .line 1
    invoke-static {}, Lcom/facebook/react/shell/MainReactPackage;->viewManagersMap$lambda$11()Lcom/facebook/react/bridge/NativeModule;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method public static synthetic n()Lcom/facebook/react/bridge/NativeModule;
    .locals 1

    .line 1
    invoke-static {}, Lcom/facebook/react/shell/MainReactPackage;->viewManagersMap$lambda$8()Lcom/facebook/react/bridge/NativeModule;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method public static synthetic o()Lcom/facebook/react/bridge/NativeModule;
    .locals 1

    .line 1
    invoke-static {}, Lcom/facebook/react/shell/MainReactPackage;->viewManagersMap$lambda$4()Lcom/facebook/react/bridge/NativeModule;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method public static synthetic p(Ljava/util/LinkedHashMap;)Ljava/util/Map;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/shell/MainReactPackage;->fallbackForMissingClass$lambda$2(Ljava/util/Map;)Ljava/util/Map;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic q()Lcom/facebook/react/bridge/NativeModule;
    .locals 1

    .line 1
    invoke-static {}, Lcom/facebook/react/shell/MainReactPackage;->viewManagersMap$lambda$13()Lcom/facebook/react/bridge/NativeModule;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method private static final viewManagersMap$lambda$0()Lcom/facebook/react/bridge/NativeModule;
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/views/drawer/ReactDrawerLayoutManager;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/views/drawer/ReactDrawerLayoutManager;-><init>()V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method private static final viewManagersMap$lambda$1()Lcom/facebook/react/bridge/NativeModule;
    .locals 3

    .line 1
    new-instance v0, Lcom/facebook/react/views/scroll/ReactHorizontalScrollViewManager;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x1

    .line 5
    invoke-direct {v0, v1, v2, v1}, Lcom/facebook/react/views/scroll/ReactHorizontalScrollViewManager;-><init>(Lcom/facebook/react/views/scroll/FpsListener;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 6
    .line 7
    .line 8
    return-object v0
.end method

.method private static final viewManagersMap$lambda$10()Lcom/facebook/react/bridge/NativeModule;
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/views/textinput/ReactTextInputManager;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/views/textinput/ReactTextInputManager;-><init>()V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method private static final viewManagersMap$lambda$11()Lcom/facebook/react/bridge/NativeModule;
    .locals 3

    .line 1
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->enablePreparedTextLayout()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x1

    .line 6
    const/4 v2, 0x0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    new-instance v0, Lcom/facebook/react/views/text/PreparedLayoutTextViewManager;

    .line 10
    .line 11
    invoke-direct {v0, v2, v1, v2}, Lcom/facebook/react/views/text/PreparedLayoutTextViewManager;-><init>(Lcom/facebook/react/views/text/ReactTextViewManagerCallback;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 12
    .line 13
    .line 14
    return-object v0

    .line 15
    :cond_0
    new-instance v0, Lcom/facebook/react/views/text/ReactTextViewManager;

    .line 16
    .line 17
    invoke-direct {v0, v2, v1, v2}, Lcom/facebook/react/views/text/ReactTextViewManager;-><init>(Lcom/facebook/react/views/text/ReactTextViewManagerCallback;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 18
    .line 19
    .line 20
    return-object v0
.end method

.method private static final viewManagersMap$lambda$12()Lcom/facebook/react/bridge/NativeModule;
    .locals 3

    .line 1
    new-instance v0, Lcom/facebook/react/views/text/SelectableTextViewManager;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x1

    .line 5
    invoke-direct {v0, v1, v2, v1}, Lcom/facebook/react/views/text/SelectableTextViewManager;-><init>(Lcom/facebook/react/views/text/ReactTextViewManagerCallback;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 6
    .line 7
    .line 8
    return-object v0
.end method

.method private static final viewManagersMap$lambda$13()Lcom/facebook/react/bridge/NativeModule;
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/views/view/ReactViewManager;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/views/view/ReactViewManager;-><init>()V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method private static final viewManagersMap$lambda$14()Lcom/facebook/react/bridge/NativeModule;
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/views/virtual/view/ReactVirtualViewManager;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/views/virtual/view/ReactVirtualViewManager;-><init>()V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method private static final viewManagersMap$lambda$15()Lcom/facebook/react/bridge/NativeModule;
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/views/unimplementedview/ReactUnimplementedViewManager;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/views/unimplementedview/ReactUnimplementedViewManager;-><init>()V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method private static final viewManagersMap$lambda$2()Lcom/facebook/react/bridge/NativeModule;
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/views/scroll/ReactHorizontalScrollContainerViewManager;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/views/scroll/ReactHorizontalScrollContainerViewManager;-><init>()V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method private static final viewManagersMap$lambda$3()Lcom/facebook/react/bridge/NativeModule;
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/views/progressbar/ReactProgressBarViewManager;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/views/progressbar/ReactProgressBarViewManager;-><init>()V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method private static final viewManagersMap$lambda$4()Lcom/facebook/react/bridge/NativeModule;
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/views/safeareaview/ReactSafeAreaViewManager;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/views/safeareaview/ReactSafeAreaViewManager;-><init>()V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method private static final viewManagersMap$lambda$5()Lcom/facebook/react/bridge/NativeModule;
    .locals 3

    .line 1
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->useNestedScrollViewAndroid()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x1

    .line 6
    const/4 v2, 0x0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    new-instance v0, Lcom/facebook/react/views/scroll/ReactNestedScrollViewManager;

    .line 10
    .line 11
    invoke-direct {v0, v2, v1, v2}, Lcom/facebook/react/views/scroll/ReactNestedScrollViewManager;-><init>(Lcom/facebook/react/views/scroll/FpsListener;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 12
    .line 13
    .line 14
    return-object v0

    .line 15
    :cond_0
    new-instance v0, Lcom/facebook/react/views/scroll/ReactScrollViewManager;

    .line 16
    .line 17
    invoke-direct {v0, v2, v1, v2}, Lcom/facebook/react/views/scroll/ReactScrollViewManager;-><init>(Lcom/facebook/react/views/scroll/FpsListener;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 18
    .line 19
    .line 20
    return-object v0
.end method

.method private static final viewManagersMap$lambda$6()Lcom/facebook/react/bridge/NativeModule;
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/views/switchview/ReactSwitchManager;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/views/switchview/ReactSwitchManager;-><init>()V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method private static final viewManagersMap$lambda$7()Lcom/facebook/react/bridge/NativeModule;
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/views/swiperefresh/SwipeRefreshLayoutManager;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/views/swiperefresh/SwipeRefreshLayoutManager;-><init>()V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method private static final viewManagersMap$lambda$8()Lcom/facebook/react/bridge/NativeModule;
    .locals 6

    .line 1
    new-instance v0, Lcom/facebook/react/views/image/ReactImageManager;

    .line 2
    .line 3
    const/4 v4, 0x7

    .line 4
    const/4 v5, 0x0

    .line 5
    const/4 v1, 0x0

    .line 6
    const/4 v2, 0x0

    .line 7
    const/4 v3, 0x0

    .line 8
    invoke-direct/range {v0 .. v5}, Lcom/facebook/react/views/image/ReactImageManager;-><init>(Lu;Lcom/facebook/react/views/image/GlobalImageLoadListener;Lcom/facebook/react/views/image/ReactCallerContextFactory;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 9
    .line 10
    .line 11
    return-object v0
.end method

.method private static final viewManagersMap$lambda$9()Lcom/facebook/react/bridge/NativeModule;
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/views/modal/ReactModalHostManager;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/views/modal/ReactModalHostManager;-><init>()V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method


# virtual methods
.method public createViewManager(Lcom/facebook/react/bridge/ReactApplicationContext;Ljava/lang/String;)Lcom/facebook/react/uimanager/ViewManager;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/bridge/ReactApplicationContext;",
            "Ljava/lang/String;",
            ")",
            "Lcom/facebook/react/uimanager/ViewManager<",
            "**>;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object p0, p0, Lcom/facebook/react/shell/MainReactPackage;->viewManagersMap:Ljava/util/Map;

    .line 8
    .line 9
    invoke-interface {p0, p2}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    check-cast p0, Lcom/facebook/react/bridge/ModuleSpec;

    .line 14
    .line 15
    const/4 p1, 0x0

    .line 16
    if-eqz p0, :cond_0

    .line 17
    .line 18
    invoke-virtual {p0}, Lcom/facebook/react/bridge/ModuleSpec;->provider()Ljavax/inject/Provider;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    if-eqz p0, :cond_0

    .line 23
    .line 24
    invoke-interface {p0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    check-cast p0, Lcom/facebook/react/bridge/NativeModule;

    .line 29
    .line 30
    goto :goto_0

    .line 31
    :cond_0
    move-object p0, p1

    .line 32
    :goto_0
    instance-of p2, p0, Lcom/facebook/react/uimanager/ViewManager;

    .line 33
    .line 34
    if-eqz p2, :cond_1

    .line 35
    .line 36
    check-cast p0, Lcom/facebook/react/uimanager/ViewManager;

    .line 37
    .line 38
    return-object p0

    .line 39
    :cond_1
    return-object p1
.end method

.method public createViewManagers(Lcom/facebook/react/bridge/ReactApplicationContext;)Ljava/util/List;
    .locals 18
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/bridge/ReactApplicationContext;",
            ")",
            "Ljava/util/List<",
            "Lcom/facebook/react/uimanager/ViewManager<",
            "**>;>;"
        }
    .end annotation

    .line 1
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lcom/facebook/react/views/drawer/ReactDrawerLayoutManager;

    .line 5
    .line 6
    invoke-direct {v0}, Lcom/facebook/react/views/drawer/ReactDrawerLayoutManager;-><init>()V

    .line 7
    .line 8
    .line 9
    new-instance v1, Lcom/facebook/react/views/scroll/ReactHorizontalScrollViewManager;

    .line 10
    .line 11
    const/4 v2, 0x0

    .line 12
    const/4 v3, 0x1

    .line 13
    invoke-direct {v1, v2, v3, v2}, Lcom/facebook/react/views/scroll/ReactHorizontalScrollViewManager;-><init>(Lcom/facebook/react/views/scroll/FpsListener;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 14
    .line 15
    .line 16
    new-instance v4, Lcom/facebook/react/views/scroll/ReactHorizontalScrollContainerViewManager;

    .line 17
    .line 18
    invoke-direct {v4}, Lcom/facebook/react/views/scroll/ReactHorizontalScrollContainerViewManager;-><init>()V

    .line 19
    .line 20
    .line 21
    new-instance v5, Lcom/facebook/react/views/progressbar/ReactProgressBarViewManager;

    .line 22
    .line 23
    invoke-direct {v5}, Lcom/facebook/react/views/progressbar/ReactProgressBarViewManager;-><init>()V

    .line 24
    .line 25
    .line 26
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->useNestedScrollViewAndroid()Z

    .line 27
    .line 28
    .line 29
    move-result v6

    .line 30
    if-eqz v6, :cond_0

    .line 31
    .line 32
    new-instance v6, Lcom/facebook/react/views/scroll/ReactNestedScrollViewManager;

    .line 33
    .line 34
    invoke-direct {v6, v2, v3, v2}, Lcom/facebook/react/views/scroll/ReactNestedScrollViewManager;-><init>(Lcom/facebook/react/views/scroll/FpsListener;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 35
    .line 36
    .line 37
    goto :goto_0

    .line 38
    :cond_0
    new-instance v6, Lcom/facebook/react/views/scroll/ReactScrollViewManager;

    .line 39
    .line 40
    invoke-direct {v6, v2, v3, v2}, Lcom/facebook/react/views/scroll/ReactScrollViewManager;-><init>(Lcom/facebook/react/views/scroll/FpsListener;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 41
    .line 42
    .line 43
    :goto_0
    new-instance v7, Lcom/facebook/react/views/switchview/ReactSwitchManager;

    .line 44
    .line 45
    invoke-direct {v7}, Lcom/facebook/react/views/switchview/ReactSwitchManager;-><init>()V

    .line 46
    .line 47
    .line 48
    new-instance v8, Lcom/facebook/react/views/safeareaview/ReactSafeAreaViewManager;

    .line 49
    .line 50
    invoke-direct {v8}, Lcom/facebook/react/views/safeareaview/ReactSafeAreaViewManager;-><init>()V

    .line 51
    .line 52
    .line 53
    new-instance v9, Lcom/facebook/react/views/swiperefresh/SwipeRefreshLayoutManager;

    .line 54
    .line 55
    invoke-direct {v9}, Lcom/facebook/react/views/swiperefresh/SwipeRefreshLayoutManager;-><init>()V

    .line 56
    .line 57
    .line 58
    new-instance v10, Lcom/facebook/react/views/image/ReactImageManager;

    .line 59
    .line 60
    const/4 v14, 0x7

    .line 61
    const/4 v15, 0x0

    .line 62
    const/4 v11, 0x0

    .line 63
    const/4 v12, 0x0

    .line 64
    const/4 v13, 0x0

    .line 65
    invoke-direct/range {v10 .. v15}, Lcom/facebook/react/views/image/ReactImageManager;-><init>(Lu;Lcom/facebook/react/views/image/GlobalImageLoadListener;Lcom/facebook/react/views/image/ReactCallerContextFactory;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 66
    .line 67
    .line 68
    new-instance v11, Lcom/facebook/react/views/modal/ReactModalHostManager;

    .line 69
    .line 70
    invoke-direct {v11}, Lcom/facebook/react/views/modal/ReactModalHostManager;-><init>()V

    .line 71
    .line 72
    .line 73
    new-instance v12, Lcom/facebook/react/views/textinput/ReactTextInputManager;

    .line 74
    .line 75
    invoke-direct {v12}, Lcom/facebook/react/views/textinput/ReactTextInputManager;-><init>()V

    .line 76
    .line 77
    .line 78
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->enablePreparedTextLayout()Z

    .line 79
    .line 80
    .line 81
    move-result v13

    .line 82
    if-eqz v13, :cond_1

    .line 83
    .line 84
    new-instance v13, Lcom/facebook/react/views/text/PreparedLayoutTextViewManager;

    .line 85
    .line 86
    invoke-direct {v13, v2, v3, v2}, Lcom/facebook/react/views/text/PreparedLayoutTextViewManager;-><init>(Lcom/facebook/react/views/text/ReactTextViewManagerCallback;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 87
    .line 88
    .line 89
    goto :goto_1

    .line 90
    :cond_1
    new-instance v13, Lcom/facebook/react/views/text/ReactTextViewManager;

    .line 91
    .line 92
    invoke-direct {v13, v2, v3, v2}, Lcom/facebook/react/views/text/ReactTextViewManager;-><init>(Lcom/facebook/react/views/text/ReactTextViewManagerCallback;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 93
    .line 94
    .line 95
    :goto_1
    new-instance v14, Lcom/facebook/react/views/text/SelectableTextViewManager;

    .line 96
    .line 97
    invoke-direct {v14, v2, v3, v2}, Lcom/facebook/react/views/text/SelectableTextViewManager;-><init>(Lcom/facebook/react/views/text/ReactTextViewManagerCallback;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 98
    .line 99
    .line 100
    new-instance v2, Lcom/facebook/react/views/view/ReactViewManager;

    .line 101
    .line 102
    invoke-direct {v2}, Lcom/facebook/react/views/view/ReactViewManager;-><init>()V

    .line 103
    .line 104
    .line 105
    new-instance v15, Lcom/facebook/react/views/virtual/view/ReactVirtualViewManager;

    .line 106
    .line 107
    invoke-direct {v15}, Lcom/facebook/react/views/virtual/view/ReactVirtualViewManager;-><init>()V

    .line 108
    .line 109
    .line 110
    new-instance v16, Lcom/facebook/react/views/unimplementedview/ReactUnimplementedViewManager;

    .line 111
    .line 112
    invoke-direct/range {v16 .. v16}, Lcom/facebook/react/views/unimplementedview/ReactUnimplementedViewManager;-><init>()V

    .line 113
    .line 114
    .line 115
    move/from16 p0, v3

    .line 116
    .line 117
    const/16 v3, 0x10

    .line 118
    .line 119
    new-array v3, v3, [Lcom/facebook/react/uimanager/BaseViewManager;

    .line 120
    .line 121
    const/16 v17, 0x0

    .line 122
    .line 123
    aput-object v0, v3, v17

    .line 124
    .line 125
    aput-object v1, v3, p0

    .line 126
    .line 127
    const/4 v0, 0x2

    .line 128
    aput-object v4, v3, v0

    .line 129
    .line 130
    const/4 v0, 0x3

    .line 131
    aput-object v5, v3, v0

    .line 132
    .line 133
    const/4 v0, 0x4

    .line 134
    aput-object v6, v3, v0

    .line 135
    .line 136
    const/4 v0, 0x5

    .line 137
    aput-object v7, v3, v0

    .line 138
    .line 139
    const/4 v0, 0x6

    .line 140
    aput-object v8, v3, v0

    .line 141
    .line 142
    const/4 v0, 0x7

    .line 143
    aput-object v9, v3, v0

    .line 144
    .line 145
    const/16 v0, 0x8

    .line 146
    .line 147
    aput-object v10, v3, v0

    .line 148
    .line 149
    const/16 v0, 0x9

    .line 150
    .line 151
    aput-object v11, v3, v0

    .line 152
    .line 153
    const/16 v0, 0xa

    .line 154
    .line 155
    aput-object v12, v3, v0

    .line 156
    .line 157
    const/16 v0, 0xb

    .line 158
    .line 159
    aput-object v13, v3, v0

    .line 160
    .line 161
    const/16 v0, 0xc

    .line 162
    .line 163
    aput-object v14, v3, v0

    .line 164
    .line 165
    const/16 v0, 0xd

    .line 166
    .line 167
    aput-object v2, v3, v0

    .line 168
    .line 169
    const/16 v0, 0xe

    .line 170
    .line 171
    aput-object v15, v3, v0

    .line 172
    .line 173
    const/16 v0, 0xf

    .line 174
    .line 175
    aput-object v16, v3, v0

    .line 176
    .line 177
    invoke-static {v3}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 178
    .line 179
    .line 180
    move-result-object v0

    .line 181
    return-object v0
.end method

.method public getModule(Ljava/lang/String;Lcom/facebook/react/bridge/ReactApplicationContext;)Lcom/facebook/react/bridge/NativeModule;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const-string v0, "AccessibilityInfo"

    .line 8
    .line 9
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    if-eqz v0, :cond_0

    .line 14
    .line 15
    new-instance p0, Lcom/facebook/react/modules/accessibilityinfo/AccessibilityInfoModule;

    .line 16
    .line 17
    invoke-direct {p0, p2}, Lcom/facebook/react/modules/accessibilityinfo/AccessibilityInfoModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 18
    .line 19
    .line 20
    return-object p0

    .line 21
    :cond_0
    const-string v0, "Appearance"

    .line 22
    .line 23
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 24
    .line 25
    .line 26
    move-result v0

    .line 27
    const/4 v1, 0x0

    .line 28
    if-eqz v0, :cond_1

    .line 29
    .line 30
    new-instance p0, Lcom/facebook/react/modules/appearance/AppearanceModule;

    .line 31
    .line 32
    const/4 p1, 0x2

    .line 33
    invoke-direct {p0, p2, v1, p1, v1}, Lcom/facebook/react/modules/appearance/AppearanceModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;Lcom/facebook/react/modules/appearance/AppearanceModule$OverrideColorScheme;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 34
    .line 35
    .line 36
    return-object p0

    .line 37
    :cond_1
    const-string v0, "AppState"

    .line 38
    .line 39
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 40
    .line 41
    .line 42
    move-result v0

    .line 43
    if-eqz v0, :cond_2

    .line 44
    .line 45
    new-instance p0, Lcom/facebook/react/modules/appstate/AppStateModule;

    .line 46
    .line 47
    invoke-direct {p0, p2}, Lcom/facebook/react/modules/appstate/AppStateModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 48
    .line 49
    .line 50
    return-object p0

    .line 51
    :cond_2
    const-string v0, "BlobModule"

    .line 52
    .line 53
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 54
    .line 55
    .line 56
    move-result v0

    .line 57
    if-eqz v0, :cond_3

    .line 58
    .line 59
    new-instance p0, Lcom/facebook/react/modules/blob/BlobModule;

    .line 60
    .line 61
    invoke-direct {p0, p2}, Lcom/facebook/react/modules/blob/BlobModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 62
    .line 63
    .line 64
    return-object p0

    .line 65
    :cond_3
    const-string v0, "DevLoadingView"

    .line 66
    .line 67
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 68
    .line 69
    .line 70
    move-result v0

    .line 71
    if-eqz v0, :cond_4

    .line 72
    .line 73
    new-instance p0, Lcom/facebook/react/modules/devloading/DevLoadingModule;

    .line 74
    .line 75
    invoke-direct {p0, p2}, Lcom/facebook/react/modules/devloading/DevLoadingModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 76
    .line 77
    .line 78
    return-object p0

    .line 79
    :cond_4
    sget-object v0, Lcom/facebook/react/modules/blob/FileReaderModule;->Companion:Lcom/facebook/react/modules/blob/FileReaderModule$Companion;

    .line 80
    .line 81
    invoke-virtual {v0}, Lcom/facebook/react/modules/blob/FileReaderModule$Companion;->getNAME()Ljava/lang/String;

    .line 82
    .line 83
    .line 84
    move-result-object v0

    .line 85
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 86
    .line 87
    .line 88
    move-result v0

    .line 89
    if-eqz v0, :cond_5

    .line 90
    .line 91
    new-instance p0, Lcom/facebook/react/modules/blob/FileReaderModule;

    .line 92
    .line 93
    invoke-direct {p0, p2}, Lcom/facebook/react/modules/blob/FileReaderModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 94
    .line 95
    .line 96
    return-object p0

    .line 97
    :cond_5
    const-string v0, "Clipboard"

    .line 98
    .line 99
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 100
    .line 101
    .line 102
    move-result v0

    .line 103
    if-eqz v0, :cond_6

    .line 104
    .line 105
    new-instance p0, Lcom/facebook/react/modules/clipboard/ClipboardModule;

    .line 106
    .line 107
    invoke-direct {p0, p2}, Lcom/facebook/react/modules/clipboard/ClipboardModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 108
    .line 109
    .line 110
    return-object p0

    .line 111
    :cond_6
    const-string v0, "DialogManagerAndroid"

    .line 112
    .line 113
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 114
    .line 115
    .line 116
    move-result v0

    .line 117
    if-eqz v0, :cond_7

    .line 118
    .line 119
    new-instance p0, Lcom/facebook/react/modules/dialog/DialogModule;

    .line 120
    .line 121
    invoke-direct {p0, p2}, Lcom/facebook/react/modules/dialog/DialogModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 122
    .line 123
    .line 124
    return-object p0

    .line 125
    :cond_7
    const-string v0, "FrescoModule"

    .line 126
    .line 127
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 128
    .line 129
    .line 130
    move-result v0

    .line 131
    if-eqz v0, :cond_9

    .line 132
    .line 133
    new-instance p1, Lcom/facebook/react/modules/fresco/FrescoModule;

    .line 134
    .line 135
    iget-object p0, p0, Lcom/facebook/react/shell/MainReactPackage;->config:Lcom/facebook/react/shell/MainPackageConfig;

    .line 136
    .line 137
    if-eqz p0, :cond_8

    .line 138
    .line 139
    invoke-virtual {p0}, Lcom/facebook/react/shell/MainPackageConfig;->getFrescoConfig()Lvc1;

    .line 140
    .line 141
    .line 142
    move-result-object v1

    .line 143
    :cond_8
    const/4 p0, 0x1

    .line 144
    invoke-direct {p1, p2, p0, v1}, Lcom/facebook/react/modules/fresco/FrescoModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;ZLvc1;)V

    .line 145
    .line 146
    .line 147
    return-object p1

    .line 148
    :cond_9
    const-string p0, "I18nManager"

    .line 149
    .line 150
    invoke-virtual {p1, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 151
    .line 152
    .line 153
    move-result p0

    .line 154
    if-eqz p0, :cond_a

    .line 155
    .line 156
    new-instance p0, Lcom/facebook/react/modules/i18nmanager/I18nManagerModule;

    .line 157
    .line 158
    invoke-direct {p0, p2}, Lcom/facebook/react/modules/i18nmanager/I18nManagerModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 159
    .line 160
    .line 161
    return-object p0

    .line 162
    :cond_a
    const-string p0, "ImageLoader"

    .line 163
    .line 164
    invoke-virtual {p1, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 165
    .line 166
    .line 167
    move-result p0

    .line 168
    if-eqz p0, :cond_b

    .line 169
    .line 170
    new-instance p0, Lcom/facebook/react/modules/image/ImageLoaderModule;

    .line 171
    .line 172
    invoke-direct {p0, p2}, Lcom/facebook/react/modules/image/ImageLoaderModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 173
    .line 174
    .line 175
    return-object p0

    .line 176
    :cond_b
    const-string p0, "ImageStoreManager"

    .line 177
    .line 178
    invoke-virtual {p1, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 179
    .line 180
    .line 181
    move-result p0

    .line 182
    if-eqz p0, :cond_c

    .line 183
    .line 184
    new-instance p0, Lcom/facebook/react/modules/camera/ImageStoreManager;

    .line 185
    .line 186
    invoke-direct {p0, p2}, Lcom/facebook/react/modules/camera/ImageStoreManager;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 187
    .line 188
    .line 189
    return-object p0

    .line 190
    :cond_c
    const-string p0, "IntentAndroid"

    .line 191
    .line 192
    invoke-virtual {p1, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 193
    .line 194
    .line 195
    move-result p0

    .line 196
    if-eqz p0, :cond_d

    .line 197
    .line 198
    new-instance p0, Lcom/facebook/react/modules/intent/IntentModule;

    .line 199
    .line 200
    invoke-direct {p0, p2}, Lcom/facebook/react/modules/intent/IntentModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 201
    .line 202
    .line 203
    return-object p0

    .line 204
    :cond_d
    const-string p0, "NativeAnimatedModule"

    .line 205
    .line 206
    invoke-virtual {p1, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 207
    .line 208
    .line 209
    move-result p0

    .line 210
    if-eqz p0, :cond_e

    .line 211
    .line 212
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->cxxNativeAnimatedEnabled()Z

    .line 213
    .line 214
    .line 215
    move-result p0

    .line 216
    if-nez p0, :cond_18

    .line 217
    .line 218
    new-instance p0, Lcom/facebook/react/animated/NativeAnimatedModule;

    .line 219
    .line 220
    invoke-direct {p0, p2}, Lcom/facebook/react/animated/NativeAnimatedModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 221
    .line 222
    .line 223
    return-object p0

    .line 224
    :cond_e
    const-string p0, "Networking"

    .line 225
    .line 226
    invoke-virtual {p1, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 227
    .line 228
    .line 229
    move-result p0

    .line 230
    if-eqz p0, :cond_f

    .line 231
    .line 232
    new-instance p0, Lcom/facebook/react/modules/network/NetworkingModule;

    .line 233
    .line 234
    invoke-direct {p0, p2}, Lcom/facebook/react/modules/network/NetworkingModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 235
    .line 236
    .line 237
    return-object p0

    .line 238
    :cond_f
    const-string p0, "PermissionsAndroid"

    .line 239
    .line 240
    invoke-virtual {p1, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 241
    .line 242
    .line 243
    move-result p0

    .line 244
    if-eqz p0, :cond_10

    .line 245
    .line 246
    new-instance p0, Lcom/facebook/react/modules/permissions/PermissionsModule;

    .line 247
    .line 248
    invoke-direct {p0, p2}, Lcom/facebook/react/modules/permissions/PermissionsModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 249
    .line 250
    .line 251
    return-object p0

    .line 252
    :cond_10
    const-string p0, "ShareModule"

    .line 253
    .line 254
    invoke-virtual {p1, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 255
    .line 256
    .line 257
    move-result p0

    .line 258
    if-eqz p0, :cond_11

    .line 259
    .line 260
    new-instance p0, Lcom/facebook/react/modules/share/ShareModule;

    .line 261
    .line 262
    invoke-direct {p0, p2}, Lcom/facebook/react/modules/share/ShareModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 263
    .line 264
    .line 265
    return-object p0

    .line 266
    :cond_11
    const-string p0, "StatusBarManager"

    .line 267
    .line 268
    invoke-virtual {p1, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 269
    .line 270
    .line 271
    move-result p0

    .line 272
    if-eqz p0, :cond_12

    .line 273
    .line 274
    new-instance p0, Lcom/facebook/react/modules/statusbar/StatusBarModule;

    .line 275
    .line 276
    invoke-direct {p0, p2}, Lcom/facebook/react/modules/statusbar/StatusBarModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 277
    .line 278
    .line 279
    return-object p0

    .line 280
    :cond_12
    const-string p0, "SoundManager"

    .line 281
    .line 282
    invoke-virtual {p1, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 283
    .line 284
    .line 285
    move-result p0

    .line 286
    if-eqz p0, :cond_13

    .line 287
    .line 288
    new-instance p0, Lcom/facebook/react/modules/sound/SoundManagerModule;

    .line 289
    .line 290
    invoke-direct {p0, p2}, Lcom/facebook/react/modules/sound/SoundManagerModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 291
    .line 292
    .line 293
    return-object p0

    .line 294
    :cond_13
    const-string p0, "ToastAndroid"

    .line 295
    .line 296
    invoke-virtual {p1, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 297
    .line 298
    .line 299
    move-result p0

    .line 300
    if-eqz p0, :cond_14

    .line 301
    .line 302
    new-instance p0, Lcom/facebook/react/modules/toast/ToastModule;

    .line 303
    .line 304
    invoke-direct {p0, p2}, Lcom/facebook/react/modules/toast/ToastModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 305
    .line 306
    .line 307
    return-object p0

    .line 308
    :cond_14
    const-string p0, "Vibration"

    .line 309
    .line 310
    invoke-virtual {p1, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 311
    .line 312
    .line 313
    move-result p0

    .line 314
    if-eqz p0, :cond_15

    .line 315
    .line 316
    new-instance p0, Lcom/facebook/react/modules/vibration/VibrationModule;

    .line 317
    .line 318
    invoke-direct {p0, p2}, Lcom/facebook/react/modules/vibration/VibrationModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 319
    .line 320
    .line 321
    return-object p0

    .line 322
    :cond_15
    const-string p0, "WebSocketModule"

    .line 323
    .line 324
    invoke-virtual {p1, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 325
    .line 326
    .line 327
    move-result p0

    .line 328
    if-eqz p0, :cond_16

    .line 329
    .line 330
    new-instance p0, Lcom/facebook/react/modules/websocket/WebSocketModule;

    .line 331
    .line 332
    invoke-direct {p0, p2}, Lcom/facebook/react/modules/websocket/WebSocketModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 333
    .line 334
    .line 335
    return-object p0

    .line 336
    :cond_16
    const-string p0, "ReactDevToolsSettingsManager"

    .line 337
    .line 338
    invoke-virtual {p1, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 339
    .line 340
    .line 341
    move-result p0

    .line 342
    if-eqz p0, :cond_17

    .line 343
    .line 344
    new-instance p0, Lcom/facebook/react/modules/reactdevtoolssettings/ReactDevToolsSettingsManagerModule;

    .line 345
    .line 346
    invoke-direct {p0, p2}, Lcom/facebook/react/modules/reactdevtoolssettings/ReactDevToolsSettingsManagerModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 347
    .line 348
    .line 349
    return-object p0

    .line 350
    :cond_17
    const-string p0, "ReactDevToolsRuntimeSettingsModule"

    .line 351
    .line 352
    invoke-virtual {p1, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 353
    .line 354
    .line 355
    move-result p0

    .line 356
    if-eqz p0, :cond_18

    .line 357
    .line 358
    new-instance p0, Lcom/facebook/react/modules/devtoolsruntimesettings/ReactDevToolsRuntimeSettingsModule;

    .line 359
    .line 360
    invoke-direct {p0, p2}, Lcom/facebook/react/modules/devtoolsruntimesettings/ReactDevToolsRuntimeSettingsModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 361
    .line 362
    .line 363
    return-object p0

    .line 364
    :cond_18
    return-object v1
.end method

.method public getReactModuleInfoProvider()Lcom/facebook/react/module/model/ReactModuleInfoProvider;
    .locals 4

    .line 1
    const-string v0, "No ReactModuleInfoProvider for MainReactPackage$$ReactModuleInfoProvider"

    .line 2
    .line 3
    invoke-static {}, Lcom/facebook/react/common/ClassFinder;->canLoadClassesFromAnnotationProcessors()Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-nez v1, :cond_0

    .line 8
    .line 9
    invoke-direct {p0}, Lcom/facebook/react/shell/MainReactPackage;->fallbackForMissingClass()Lcom/facebook/react/module/model/ReactModuleInfoProvider;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0

    .line 14
    :cond_0
    const/4 v1, 0x0

    .line 15
    :try_start_0
    const-string v2, "com.facebook.react.shell.MainReactPackage$$ReactModuleInfoProvider"

    .line 16
    .line 17
    invoke-static {v2}, Lcom/facebook/react/common/ClassFinder;->findClass(Ljava/lang/String;)Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    move-result-object v2

    .line 21
    if-eqz v2, :cond_1

    .line 22
    .line 23
    invoke-virtual {v2}, Ljava/lang/Class;->newInstance()Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object v2

    .line 27
    goto :goto_0

    .line 28
    :cond_1
    move-object v2, v1

    .line 29
    :goto_0
    instance-of v3, v2, Lcom/facebook/react/module/model/ReactModuleInfoProvider;

    .line 30
    .line 31
    if-eqz v3, :cond_2

    .line 32
    .line 33
    check-cast v2, Lcom/facebook/react/module/model/ReactModuleInfoProvider;

    .line 34
    .line 35
    goto :goto_1

    .line 36
    :cond_2
    move-object v2, v1

    .line 37
    :goto_1
    if-nez v2, :cond_3

    .line 38
    .line 39
    invoke-direct {p0}, Lcom/facebook/react/shell/MainReactPackage;->fallbackForMissingClass()Lcom/facebook/react/module/model/ReactModuleInfoProvider;

    .line 40
    .line 41
    .line 42
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/ClassNotFoundException; {:try_start_0 .. :try_end_0} :catch_2
    .catch Ljava/lang/InstantiationException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/IllegalAccessException; {:try_start_0 .. :try_end_0} :catch_0

    .line 43
    return-object p0

    .line 44
    :cond_3
    return-object v2

    .line 45
    :catch_0
    move-exception p0

    .line 46
    invoke-static {v0, p0}, Lp42;->i(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 47
    .line 48
    .line 49
    return-object v1

    .line 50
    :catch_1
    move-exception p0

    .line 51
    invoke-static {v0, p0}, Lp42;->i(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 52
    .line 53
    .line 54
    return-object v1

    .line 55
    :catch_2
    invoke-direct {p0}, Lcom/facebook/react/shell/MainReactPackage;->fallbackForMissingClass()Lcom/facebook/react/module/model/ReactModuleInfoProvider;

    .line 56
    .line 57
    .line 58
    move-result-object p0

    .line 59
    return-object p0
.end method

.method public getViewManagerNames(Lcom/facebook/react/bridge/ReactApplicationContext;)Ljava/util/Collection;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/bridge/ReactApplicationContext;",
            ")",
            "Ljava/util/Collection<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/facebook/react/shell/MainReactPackage;->viewManagersMap:Ljava/util/Map;

    .line 5
    .line 6
    invoke-interface {p0}, Ljava/util/Map;->keySet()Ljava/util/Set;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0
.end method

.method public getViewManagers(Lcom/facebook/react/bridge/ReactApplicationContext;)Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/bridge/ReactApplicationContext;",
            ")",
            "Ljava/util/List<",
            "Lcom/facebook/react/bridge/ModuleSpec;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/facebook/react/shell/MainReactPackage;->viewManagersMap:Ljava/util/Map;

    .line 5
    .line 6
    invoke-interface {p0}, Ljava/util/Map;->values()Ljava/util/Collection;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    invoke-static {p0}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0
.end method

.method public final getViewManagersMap()Ljava/util/Map;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/facebook/react/bridge/ModuleSpec;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/facebook/react/shell/MainReactPackage;->viewManagersMap:Ljava/util/Map;

    .line 2
    .line 3
    return-object p0
.end method
