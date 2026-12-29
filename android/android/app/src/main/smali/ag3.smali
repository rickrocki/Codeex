.class public final Lag3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lbd3;
.implements Lwt2;
.implements Lid1;
.implements Ltq0;
.implements Ldn;
.implements Laf1;
.implements Lix1;
.implements Lzm;
.implements Ltz0;
.implements Lkl0;
.implements Lyg2;


# static fields
.field public static a0:Lag3;

.field public static volatile b0:Lag3;

.field public static final c0:Ljava/lang/Object;


# instance fields
.field public final synthetic W:B

.field public X:Ljava/lang/Object;

.field public Y:Ljava/lang/Object;

.field public Z:Ljava/lang/Object;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Ljava/lang/Object;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lag3;->c0:Ljava/lang/Object;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(B)V
    .locals 4

    iput-byte p1, p0, Lag3;->W:B

    packed-switch p1, :pswitch_data_0

    .line 1329
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 1330
    new-instance p1, Lbu1;

    .line 1331
    invoke-direct {p1}, Landroidx/lifecycle/b;-><init>()V

    .line 1332
    iput-object p1, p0, Lag3;->X:Ljava/lang/Object;

    .line 1333
    new-instance p1, Ljava/util/HashMap;

    invoke-direct {p1}, Ljava/util/HashMap;-><init>()V

    iput-object p1, p0, Lag3;->Y:Ljava/lang/Object;

    return-void

    .line 1334
    :pswitch_0
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 1335
    new-instance p1, Llt1;

    const/4 v0, 0x0

    invoke-direct {p1, v0}, Llt1;-><init>(I)V

    iput-object p1, p0, Lag3;->X:Ljava/lang/Object;

    .line 1336
    new-instance p1, Ljava/util/HashSet;

    invoke-direct {p1}, Ljava/util/HashSet;-><init>()V

    iput-object p1, p0, Lag3;->Y:Ljava/lang/Object;

    .line 1337
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    move-result-wide v0

    const-wide/16 v2, 0x3e8

    .line 1338
    div-long/2addr v0, v2

    const-wide/32 v2, 0x7c25b080

    add-long/2addr v0, v2

    .line 1339
    new-instance p1, Lmt1;

    invoke-direct {p1, v0, v1, v0, v1}, Lmt1;-><init>(JJ)V

    iput-object p1, p0, Lag3;->Z:Ljava/lang/Object;

    return-void

    :pswitch_data_0
    .packed-switch 0x13
        :pswitch_0
    .end packed-switch
.end method

.method public synthetic constructor <init>(BZ)V
    .locals 0

    .line 1340
    iput-byte p1, p0, Lag3;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public constructor <init>(IJII)V
    .locals 2

    const/16 v0, 0xa

    iput-byte v0, p0, Lag3;->W:B

    .line 1323
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 1324
    new-instance v0, Landroid/os/HandlerThread;

    const-string v1, "DepthImageReaderProxy"

    invoke-direct {v0, v1}, Landroid/os/HandlerThread;-><init>(Ljava/lang/String;)V

    invoke-virtual {v0}, Ljava/lang/Thread;->start()V

    iput-object v0, p0, Lag3;->X:Ljava/lang/Object;

    .line 1325
    new-instance v1, Landroid/os/Handler;

    invoke-virtual {v0}, Landroid/os/HandlerThread;->getLooper()Landroid/os/Looper;

    move-result-object v0

    invoke-direct {v1, v0}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    iput-object v1, p0, Lag3;->Y:Ljava/lang/Object;

    .line 1326
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v1, 0x1d

    if-lt v0, v1, :cond_0

    .line 1327
    invoke-static {p1, p2, p3, p4, p5}, Lmj;->h(IJII)Landroid/media/ImageReader;

    move-result-object p1

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    iput-object p1, p0, Lag3;->Z:Ljava/lang/Object;

    goto :goto_0

    :cond_0
    const p2, 0x44363159

    .line 1328
    invoke-static {p1, p4, p2, p5}, Landroid/media/ImageReader;->newInstance(IIII)Landroid/media/ImageReader;

    move-result-object p1

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    iput-object p1, p0, Lag3;->Z:Ljava/lang/Object;

    :goto_0
    return-void
.end method

.method public constructor <init>(Landroid/content/Context;B)V
    .locals 2

    iput-byte p2, p0, Lag3;->W:B

    sparse-switch p2, :sswitch_data_0

    .line 1307
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    invoke-static {p1}, Lep2;->a(Landroid/content/Context;)Lep2;

    move-result-object p1

    iput-object p1, p0, Lag3;->X:Ljava/lang/Object;

    .line 1308
    invoke-virtual {p1}, Lep2;->b()Lcom/google/android/gms/auth/api/signin/GoogleSignInAccount;

    move-result-object p2

    iput-object p2, p0, Lag3;->Y:Ljava/lang/Object;

    .line 1309
    const-string p2, "defaultGoogleSignInAccount"

    invoke-virtual {p1, p2}, Lep2;->d(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p2

    .line 1310
    invoke-static {p2}, Landroid/text/TextUtils;->isEmpty(Ljava/lang/CharSequence;)Z

    move-result v0

    const/4 v1, 0x0

    if-nez v0, :cond_0

    const-string v0, "googleSignInOptions"

    .line 1311
    invoke-static {v0, p2}, Lep2;->f(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    move-result-object p2

    invoke-virtual {p1, p2}, Lep2;->d(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p1

    if-eqz p1, :cond_0

    .line 1312
    :try_start_0
    invoke-static {p1}, Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;->b(Ljava/lang/String;)Lcom/google/android/gms/auth/api/signin/GoogleSignInOptions;

    move-result-object v1
    :try_end_0
    .catch Lorg/json/JSONException; {:try_start_0 .. :try_end_0} :catch_0

    .line 1313
    :catch_0
    :cond_0
    iput-object v1, p0, Lag3;->Z:Ljava/lang/Object;

    return-void

    .line 1314
    :sswitch_0
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 1315
    new-instance p2, Ljb0;

    const/16 v0, 0xc

    .line 1316
    invoke-direct {p2, v0}, Ljb0;-><init>(B)V

    .line 1317
    iput-object p2, p0, Lag3;->Y:Ljava/lang/Object;

    .line 1318
    iput-object p1, p0, Lag3;->Z:Ljava/lang/Object;

    return-void

    .line 1319
    :sswitch_1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 1320
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    move-result-object p1

    iput-object p1, p0, Lag3;->Z:Ljava/lang/Object;

    .line 1321
    new-instance p1, Ljava/util/HashSet;

    invoke-direct {p1}, Ljava/util/HashSet;-><init>()V

    iput-object p1, p0, Lag3;->Y:Ljava/lang/Object;

    .line 1322
    new-instance p1, Ljava/util/HashMap;

    invoke-direct {p1}, Ljava/util/HashMap;-><init>()V

    iput-object p1, p0, Lag3;->X:Ljava/lang/Object;

    return-void

    nop

    :sswitch_data_0
    .sparse-switch
        0x1 -> :sswitch_1
        0xb -> :sswitch_0
    .end sparse-switch
.end method

.method public constructor <init>(Leo2;)V
    .locals 1

    const/4 v0, 0x2

    iput-byte v0, p0, Lag3;->W:B

    .line 1359
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 1360
    iput-object p1, p0, Lag3;->X:Ljava/lang/Object;

    .line 1361
    invoke-static {}, Landroid/view/Choreographer;->getInstance()Landroid/view/Choreographer;

    move-result-object p1

    iput-object p1, p0, Lag3;->Y:Ljava/lang/Object;

    .line 1362
    new-instance p1, Lq6;

    invoke-direct {p1, p0}, Lq6;-><init>(Lag3;)V

    iput-object p1, p0, Lag3;->Z:Ljava/lang/Object;

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 1305
    iput-byte p4, p0, Lag3;->W:B

    iput-object p1, p0, Lag3;->X:Ljava/lang/Object;

    iput-object p2, p0, Lag3;->Y:Ljava/lang/Object;

    iput-object p3, p0, Lag3;->Z:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;BZ)V
    .locals 0

    .line 1306
    iput-byte p4, p0, Lag3;->W:B

    iput-object p1, p0, Lag3;->Z:Ljava/lang/Object;

    iput-object p2, p0, Lag3;->X:Ljava/lang/Object;

    iput-object p3, p0, Lag3;->Y:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public constructor <init>(Ljava/lang/String;)V
    .locals 3

    const/16 v0, 0x17

    iput-byte v0, p0, Lag3;->W:B

    .line 1353
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 1354
    new-instance v0, Lag3;

    const/16 v1, 0x16

    const/4 v2, 0x0

    .line 1355
    invoke-direct {v0, v1, v2}, Lag3;-><init>(BZ)V

    .line 1356
    iput-object v0, p0, Lag3;->Y:Ljava/lang/Object;

    .line 1357
    iput-object v0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 1358
    iput-object p1, p0, Lag3;->X:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Ljava/util/LinkedHashSet;)V
    .locals 1

    const/4 v0, 0x3

    iput-byte v0, p0, Lag3;->W:B

    .line 1363
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 1364
    new-instance v0, Ljava/util/LinkedHashSet;

    invoke-direct {v0, p1}, Ljava/util/LinkedHashSet;-><init>(Ljava/util/Collection;)V

    iput-object v0, p0, Lag3;->X:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Lpe;Lew1;Lvb0;Ljava/util/Set;)V
    .locals 7

    const/16 v0, 0xc

    iput-byte v0, p0, Lag3;->W:B

    .line 1344
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 1345
    iput-object p2, p0, Lag3;->X:Ljava/lang/Object;

    .line 1346
    iput-object p1, p0, Lag3;->Y:Ljava/lang/Object;

    .line 1347
    iput-object p3, p0, Lag3;->Z:Ljava/lang/Object;

    .line 1348
    invoke-interface {p4}, Ljava/util/Set;->isEmpty()Z

    move-result p1

    if-nez p1, :cond_0

    .line 1349
    invoke-interface {p4}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    move-result-object p1

    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    move-result p2

    if-eqz p2, :cond_0

    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object p2

    check-cast p2, [I

    .line 1350
    new-instance v1, Ljava/lang/String;

    array-length p3, p2

    const/4 p4, 0x0

    invoke-direct {v1, p2, p4, p3}, Ljava/lang/String;-><init>([III)V

    .line 1351
    new-instance v6, Lou0;

    const/4 p2, 0x2

    invoke-direct {v6, v1, p2}, Lou0;-><init>(Ljava/lang/String;B)V

    .line 1352
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    move-result v3

    const/4 v4, 0x1

    const/4 v5, 0x1

    const/4 v2, 0x0

    move-object v0, p0

    invoke-virtual/range {v0 .. v6}, Lag3;->Q(Ljava/lang/CharSequence;IIIZLkk0;)Ljava/lang/Object;

    goto :goto_0

    :cond_0
    return-void
.end method

.method public constructor <init>(Lsf0;Lv43;Lxs1;)V
    .locals 15

    move-object/from16 v6, p1

    move-object/from16 v7, p2

    const/16 v0, 0x14

    iput-byte v0, p0, Lag3;->W:B

    .line 1365
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object v6, p0, Lag3;->Z:Ljava/lang/Object;

    .line 1366
    new-instance v0, Ljava/util/ArrayList;

    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    iput-object v0, p0, Lag3;->X:Ljava/lang/Object;

    const/4 v8, 0x0

    move-object/from16 v9, p3

    move v0, v8

    move v2, v0

    .line 1367
    :goto_0
    sget-object v10, Ldt1;->b0:Ldt1;

    const/4 v11, 0x1

    if-eqz v9, :cond_6

    iget v4, v9, Lxs1;->c:I

    .line 1368
    iget-byte v3, v9, Lxs1;->d:B

    add-int v5, v0, v3

    .line 1369
    iget-object v12, v9, Lxs1;->e:Lxs1;

    move v0, v2

    .line 1370
    iget-object v2, v9, Lxs1;->a:Ldt1;

    .line 1371
    sget-object v3, Ldt1;->a0:Ldt1;

    if-ne v2, v3, :cond_0

    if-nez v12, :cond_0

    if-nez v4, :cond_1

    :cond_0
    if-eqz v12, :cond_2

    .line 1372
    iget v3, v12, Lxs1;->c:I

    if-eq v4, v3, :cond_2

    :cond_1
    move v13, v11

    goto :goto_1

    :cond_2
    move v13, v8

    :goto_1
    if-nez v13, :cond_3

    move v11, v0

    :cond_3
    if-eqz v12, :cond_4

    .line 1373
    iget-object v0, v12, Lxs1;->a:Ldt1;

    if-ne v0, v2, :cond_4

    if-nez v13, :cond_4

    move v14, v5

    goto :goto_2

    .line 1374
    :cond_4
    iget-object v0, p0, Lag3;->X:Ljava/lang/Object;

    move-object v14, v0

    check-cast v14, Ljava/util/ArrayList;

    new-instance v0, Lys1;

    .line 1375
    iget v3, v9, Lxs1;->b:I

    move-object v1, p0

    .line 1376
    invoke-direct/range {v0 .. v5}, Lys1;-><init>(Lag3;Ldt1;III)V

    invoke-virtual {v14, v8, v0}, Ljava/util/ArrayList;->add(ILjava/lang/Object;)V

    move v14, v8

    :goto_2
    if-eqz v13, :cond_5

    .line 1377
    iget-object v0, p0, Lag3;->X:Ljava/lang/Object;

    move-object v13, v0

    check-cast v13, Ljava/util/ArrayList;

    new-instance v0, Lys1;

    .line 1378
    iget v3, v9, Lxs1;->b:I

    .line 1379
    iget v4, v9, Lxs1;->c:I

    const/4 v5, 0x0

    move-object v1, p0

    move-object v2, v10

    .line 1380
    invoke-direct/range {v0 .. v5}, Lys1;-><init>(Lag3;Ldt1;III)V

    invoke-virtual {v13, v8, v0}, Ljava/util/ArrayList;->add(ILjava/lang/Object;)V

    :cond_5
    move v2, v11

    move-object v9, v12

    move v0, v14

    goto :goto_0

    :cond_6
    move v0, v2

    move-object v2, v10

    .line 1381
    iget-boolean v3, v6, Lsf0;->a:Z

    iget-object v4, v6, Lsf0;->d:Ljava/lang/Object;

    move-object v6, v4

    check-cast v6, Lkn0;

    if-eqz v3, :cond_9

    .line 1382
    iget-object v3, p0, Lag3;->X:Ljava/lang/Object;

    check-cast v3, Ljava/util/ArrayList;

    invoke-virtual {v3, v8}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v3

    check-cast v3, Lys1;

    if-eqz v3, :cond_7

    .line 1383
    iget-object v3, v3, Lys1;->a:Ldt1;

    if-eq v3, v2, :cond_7

    if-eqz v0, :cond_7

    .line 1384
    iget-object v0, p0, Lag3;->X:Ljava/lang/Object;

    move-object v9, v0

    check-cast v9, Ljava/util/ArrayList;

    new-instance v0, Lys1;

    const/4 v4, 0x0

    const/4 v5, 0x0

    const/4 v3, 0x0

    move-object v1, p0

    invoke-direct/range {v0 .. v5}, Lys1;-><init>(Lag3;Ldt1;III)V

    invoke-virtual {v9, v8, v0}, Ljava/util/ArrayList;->add(ILjava/lang/Object;)V

    .line 1385
    :cond_7
    iget-object v0, p0, Lag3;->X:Ljava/lang/Object;

    check-cast v0, Ljava/util/ArrayList;

    invoke-virtual {v0, v8}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Lys1;

    .line 1386
    iget-object v3, p0, Lag3;->X:Ljava/lang/Object;

    move-object v9, v3

    check-cast v9, Ljava/util/ArrayList;

    .line 1387
    iget-object v0, v0, Lys1;->a:Ldt1;

    if-ne v0, v2, :cond_8

    move v8, v11

    .line 1388
    :cond_8
    new-instance v0, Lys1;

    const/4 v4, 0x0

    const/4 v5, 0x0

    sget-object v2, Ldt1;->d0:Ldt1;

    const/4 v3, 0x0

    move-object v1, p0

    invoke-direct/range {v0 .. v5}, Lys1;-><init>(Lag3;Ldt1;III)V

    invoke-virtual {v9, v8, v0}, Ljava/util/ArrayList;->add(ILjava/lang/Object;)V

    .line 1389
    :cond_9
    iget-byte v0, v7, Lv43;->a:B

    const/16 v2, 0x1a

    const/16 v3, 0x9

    if-gt v0, v3, :cond_a

    move v4, v11

    goto :goto_3

    :cond_a
    if-gt v0, v2, :cond_b

    const/4 v4, 0x2

    goto :goto_3

    :cond_b
    const/4 v4, 0x3

    .line 1390
    :goto_3
    invoke-static {v4}, Lc70;->w(I)I

    move-result v4

    if-eqz v4, :cond_d

    if-eq v4, v11, :cond_c

    const/16 v11, 0x1b

    const/16 v2, 0x28

    goto :goto_4

    :cond_c
    const/16 v11, 0xa

    goto :goto_4

    :cond_d
    move v2, v3

    .line 1391
    :goto_4
    invoke-virtual {p0, v7}, Lag3;->N(Lv43;)I

    move-result v3

    :goto_5
    if-ge v0, v2, :cond_e

    .line 1392
    invoke-static {v0}, Lv43;->a(I)Lv43;

    move-result-object v4

    invoke-static {v3, v4, v6}, Lhl0;->c(ILv43;Lkn0;)Z

    move-result v4

    if-nez v4, :cond_e

    add-int/lit8 v0, v0, 0x1

    goto :goto_5

    :cond_e
    :goto_6
    if-le v0, v11, :cond_f

    add-int/lit8 v2, v0, -0x1

    .line 1393
    invoke-static {v2}, Lv43;->a(I)Lv43;

    move-result-object v2

    invoke-static {v3, v2, v6}, Lhl0;->c(ILv43;Lkn0;)Z

    move-result v2

    if-eqz v2, :cond_f

    add-int/lit8 v0, v0, -0x1

    goto :goto_6

    .line 1394
    :cond_f
    invoke-static {v0}, Lv43;->a(I)Lv43;

    move-result-object v0

    iput-object v0, p0, Lag3;->Y:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Lvw1;)V
    .locals 29

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v2, p1

    .line 4
    .line 5
    const/16 v0, 0x15

    .line 6
    .line 7
    iput-byte v0, v1, Lag3;->W:B

    .line 8
    .line 9
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 10
    .line 11
    .line 12
    new-instance v0, Landroid/os/Bundle;

    .line 13
    .line 14
    invoke-direct {v0}, Landroid/os/Bundle;-><init>()V

    .line 15
    .line 16
    .line 17
    iput-object v0, v1, Lag3;->Z:Ljava/lang/Object;

    .line 18
    .line 19
    iput-object v2, v1, Lag3;->Y:Ljava/lang/Object;

    .line 20
    .line 21
    iget-object v0, v2, Lvw1;->a:Landroid/content/Context;

    .line 22
    .line 23
    iget-object v3, v2, Lvw1;->t:Ljava/util/ArrayList;

    .line 24
    .line 25
    iget-object v4, v2, Lvw1;->c:Ljava/util/ArrayList;

    .line 26
    .line 27
    iget-object v5, v2, Lvw1;->d:Ljava/util/ArrayList;

    .line 28
    .line 29
    sget v6, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 30
    .line 31
    const/16 v7, 0x1a

    .line 32
    .line 33
    if-lt v6, v7, :cond_0

    .line 34
    .line 35
    iget-object v6, v2, Lvw1;->q:Ljava/lang/String;

    .line 36
    .line 37
    invoke-static {v0, v6}, Lx6;->a(Landroid/content/Context;Ljava/lang/String;)Landroid/app/Notification$Builder;

    .line 38
    .line 39
    .line 40
    move-result-object v0

    .line 41
    iput-object v0, v1, Lag3;->X:Ljava/lang/Object;

    .line 42
    .line 43
    goto :goto_0

    .line 44
    :cond_0
    new-instance v6, Landroid/app/Notification$Builder;

    .line 45
    .line 46
    invoke-direct {v6, v0}, Landroid/app/Notification$Builder;-><init>(Landroid/content/Context;)V

    .line 47
    .line 48
    .line 49
    iput-object v6, v1, Lag3;->X:Ljava/lang/Object;

    .line 50
    .line 51
    move-object v0, v6

    .line 52
    :goto_0
    iget-object v6, v2, Lvw1;->s:Landroid/app/Notification;

    .line 53
    .line 54
    iget-wide v8, v6, Landroid/app/Notification;->when:J

    .line 55
    .line 56
    invoke-virtual {v0, v8, v9}, Landroid/app/Notification$Builder;->setWhen(J)Landroid/app/Notification$Builder;

    .line 57
    .line 58
    .line 59
    move-result-object v8

    .line 60
    iget v9, v6, Landroid/app/Notification;->icon:I

    .line 61
    .line 62
    iget v10, v6, Landroid/app/Notification;->iconLevel:I

    .line 63
    .line 64
    invoke-virtual {v8, v9, v10}, Landroid/app/Notification$Builder;->setSmallIcon(II)Landroid/app/Notification$Builder;

    .line 65
    .line 66
    .line 67
    move-result-object v8

    .line 68
    iget-object v9, v6, Landroid/app/Notification;->contentView:Landroid/widget/RemoteViews;

    .line 69
    .line 70
    invoke-virtual {v8, v9}, Landroid/app/Notification$Builder;->setContent(Landroid/widget/RemoteViews;)Landroid/app/Notification$Builder;

    .line 71
    .line 72
    .line 73
    move-result-object v8

    .line 74
    iget-object v9, v6, Landroid/app/Notification;->tickerText:Ljava/lang/CharSequence;

    .line 75
    .line 76
    const/4 v10, 0x0

    .line 77
    invoke-virtual {v8, v9, v10}, Landroid/app/Notification$Builder;->setTicker(Ljava/lang/CharSequence;Landroid/widget/RemoteViews;)Landroid/app/Notification$Builder;

    .line 78
    .line 79
    .line 80
    move-result-object v8

    .line 81
    iget-object v9, v6, Landroid/app/Notification;->vibrate:[J

    .line 82
    .line 83
    invoke-virtual {v8, v9}, Landroid/app/Notification$Builder;->setVibrate([J)Landroid/app/Notification$Builder;

    .line 84
    .line 85
    .line 86
    move-result-object v8

    .line 87
    iget v9, v6, Landroid/app/Notification;->ledARGB:I

    .line 88
    .line 89
    iget v11, v6, Landroid/app/Notification;->ledOnMS:I

    .line 90
    .line 91
    iget v12, v6, Landroid/app/Notification;->ledOffMS:I

    .line 92
    .line 93
    invoke-virtual {v8, v9, v11, v12}, Landroid/app/Notification$Builder;->setLights(III)Landroid/app/Notification$Builder;

    .line 94
    .line 95
    .line 96
    move-result-object v8

    .line 97
    iget v9, v6, Landroid/app/Notification;->flags:I

    .line 98
    .line 99
    const/4 v11, 0x2

    .line 100
    and-int/2addr v9, v11

    .line 101
    const/4 v12, 0x0

    .line 102
    const/4 v13, 0x1

    .line 103
    if-eqz v9, :cond_1

    .line 104
    .line 105
    move v9, v13

    .line 106
    goto :goto_1

    .line 107
    :cond_1
    move v9, v12

    .line 108
    :goto_1
    invoke-virtual {v8, v9}, Landroid/app/Notification$Builder;->setOngoing(Z)Landroid/app/Notification$Builder;

    .line 109
    .line 110
    .line 111
    move-result-object v8

    .line 112
    iget v9, v6, Landroid/app/Notification;->flags:I

    .line 113
    .line 114
    and-int/lit8 v9, v9, 0x8

    .line 115
    .line 116
    if-eqz v9, :cond_2

    .line 117
    .line 118
    move v9, v13

    .line 119
    goto :goto_2

    .line 120
    :cond_2
    move v9, v12

    .line 121
    :goto_2
    invoke-virtual {v8, v9}, Landroid/app/Notification$Builder;->setOnlyAlertOnce(Z)Landroid/app/Notification$Builder;

    .line 122
    .line 123
    .line 124
    move-result-object v8

    .line 125
    iget v9, v6, Landroid/app/Notification;->flags:I

    .line 126
    .line 127
    and-int/lit8 v9, v9, 0x10

    .line 128
    .line 129
    if-eqz v9, :cond_3

    .line 130
    .line 131
    move v9, v13

    .line 132
    goto :goto_3

    .line 133
    :cond_3
    move v9, v12

    .line 134
    :goto_3
    invoke-virtual {v8, v9}, Landroid/app/Notification$Builder;->setAutoCancel(Z)Landroid/app/Notification$Builder;

    .line 135
    .line 136
    .line 137
    move-result-object v8

    .line 138
    iget v9, v6, Landroid/app/Notification;->defaults:I

    .line 139
    .line 140
    invoke-virtual {v8, v9}, Landroid/app/Notification$Builder;->setDefaults(I)Landroid/app/Notification$Builder;

    .line 141
    .line 142
    .line 143
    move-result-object v8

    .line 144
    iget-object v9, v2, Lvw1;->e:Ljava/lang/CharSequence;

    .line 145
    .line 146
    invoke-virtual {v8, v9}, Landroid/app/Notification$Builder;->setContentTitle(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;

    .line 147
    .line 148
    .line 149
    move-result-object v8

    .line 150
    iget-object v9, v2, Lvw1;->f:Ljava/lang/CharSequence;

    .line 151
    .line 152
    invoke-virtual {v8, v9}, Landroid/app/Notification$Builder;->setContentText(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;

    .line 153
    .line 154
    .line 155
    move-result-object v8

    .line 156
    invoke-virtual {v8, v10}, Landroid/app/Notification$Builder;->setContentInfo(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;

    .line 157
    .line 158
    .line 159
    move-result-object v8

    .line 160
    iget-object v9, v2, Lvw1;->g:Landroid/app/PendingIntent;

    .line 161
    .line 162
    invoke-virtual {v8, v9}, Landroid/app/Notification$Builder;->setContentIntent(Landroid/app/PendingIntent;)Landroid/app/Notification$Builder;

    .line 163
    .line 164
    .line 165
    move-result-object v8

    .line 166
    iget-object v9, v6, Landroid/app/Notification;->deleteIntent:Landroid/app/PendingIntent;

    .line 167
    .line 168
    invoke-virtual {v8, v9}, Landroid/app/Notification$Builder;->setDeleteIntent(Landroid/app/PendingIntent;)Landroid/app/Notification$Builder;

    .line 169
    .line 170
    .line 171
    move-result-object v8

    .line 172
    iget v9, v6, Landroid/app/Notification;->flags:I

    .line 173
    .line 174
    and-int/lit16 v9, v9, 0x80

    .line 175
    .line 176
    if-nez v9, :cond_4

    .line 177
    .line 178
    move v13, v12

    .line 179
    :cond_4
    invoke-virtual {v8, v10, v13}, Landroid/app/Notification$Builder;->setFullScreenIntent(Landroid/app/PendingIntent;Z)Landroid/app/Notification$Builder;

    .line 180
    .line 181
    .line 182
    move-result-object v8

    .line 183
    invoke-virtual {v8, v12}, Landroid/app/Notification$Builder;->setNumber(I)Landroid/app/Notification$Builder;

    .line 184
    .line 185
    .line 186
    move-result-object v8

    .line 187
    iget-byte v9, v2, Lvw1;->k:B

    .line 188
    .line 189
    iget v13, v2, Lvw1;->l:I

    .line 190
    .line 191
    iget-boolean v14, v2, Lvw1;->m:Z

    .line 192
    .line 193
    invoke-virtual {v8, v9, v13, v14}, Landroid/app/Notification$Builder;->setProgress(IIZ)Landroid/app/Notification$Builder;

    .line 194
    .line 195
    .line 196
    invoke-virtual {v0, v10}, Landroid/app/Notification$Builder;->setLargeIcon(Landroid/graphics/drawable/Icon;)Landroid/app/Notification$Builder;

    .line 197
    .line 198
    .line 199
    invoke-virtual {v0, v10}, Landroid/app/Notification$Builder;->setSubText(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;

    .line 200
    .line 201
    .line 202
    move-result-object v0

    .line 203
    invoke-virtual {v0, v12}, Landroid/app/Notification$Builder;->setUsesChronometer(Z)Landroid/app/Notification$Builder;

    .line 204
    .line 205
    .line 206
    move-result-object v0

    .line 207
    iget v8, v2, Lvw1;->h:I

    .line 208
    .line 209
    invoke-virtual {v0, v8}, Landroid/app/Notification$Builder;->setPriority(I)Landroid/app/Notification$Builder;

    .line 210
    .line 211
    .line 212
    iget-object v8, v2, Lvw1;->b:Ljava/util/ArrayList;

    .line 213
    .line 214
    invoke-virtual {v8}, Ljava/util/ArrayList;->size()I

    .line 215
    .line 216
    .line 217
    move-result v9

    .line 218
    move v0, v12

    .line 219
    :goto_4
    const-string v14, "android.support.allowGeneratedReplies"

    .line 220
    .line 221
    if-ge v0, v9, :cond_13

    .line 222
    .line 223
    invoke-virtual {v8, v0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 224
    .line 225
    .line 226
    move-result-object v16

    .line 227
    add-int/lit8 v17, v0, 0x1

    .line 228
    .line 229
    move-object/from16 v13, v16

    .line 230
    .line 231
    check-cast v13, Luw1;

    .line 232
    .line 233
    iget-object v0, v13, Luw1;->b:Landroidx/core/graphics/drawable/IconCompat;

    .line 234
    .line 235
    move/from16 v16, v12

    .line 236
    .line 237
    if-nez v0, :cond_5

    .line 238
    .line 239
    iget v12, v13, Luw1;->e:I

    .line 240
    .line 241
    if-eqz v12, :cond_5

    .line 242
    .line 243
    invoke-static {v12}, Landroidx/core/graphics/drawable/IconCompat;->a(I)Landroidx/core/graphics/drawable/IconCompat;

    .line 244
    .line 245
    .line 246
    move-result-object v0

    .line 247
    iput-object v0, v13, Luw1;->b:Landroidx/core/graphics/drawable/IconCompat;

    .line 248
    .line 249
    :cond_5
    move-object v12, v0

    .line 250
    iget-boolean v11, v13, Luw1;->c:Z

    .line 251
    .line 252
    iget-object v15, v13, Luw1;->a:Landroid/os/Bundle;

    .line 253
    .line 254
    move-object/from16 v18, v10

    .line 255
    .line 256
    new-instance v10, Landroid/app/Notification$Action$Builder;

    .line 257
    .line 258
    if-eqz v12, :cond_d

    .line 259
    .line 260
    const-string v7, "IconCompat"

    .line 261
    .line 262
    iget v0, v12, Landroidx/core/graphics/drawable/IconCompat;->a:I

    .line 263
    .line 264
    packed-switch v0, :pswitch_data_0

    .line 265
    .line 266
    .line 267
    :pswitch_0
    const-string v0, "Unknown type"

    .line 268
    .line 269
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 270
    .line 271
    .line 272
    throw v18

    .line 273
    :pswitch_1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 274
    .line 275
    const/16 v7, 0x1e

    .line 276
    .line 277
    if-lt v0, v7, :cond_6

    .line 278
    .line 279
    invoke-virtual {v12}, Landroidx/core/graphics/drawable/IconCompat;->c()Landroid/net/Uri;

    .line 280
    .line 281
    .line 282
    move-result-object v0

    .line 283
    invoke-static {v0}, Lb1;->b(Landroid/net/Uri;)Landroid/graphics/drawable/Icon;

    .line 284
    .line 285
    .line 286
    move-result-object v0

    .line 287
    move-object/from16 v25, v3

    .line 288
    .line 289
    move-object/from16 v19, v4

    .line 290
    .line 291
    :goto_5
    move-object/from16 v23, v5

    .line 292
    .line 293
    move-object/from16 v28, v6

    .line 294
    .line 295
    move-object/from16 v20, v8

    .line 296
    .line 297
    move/from16 v22, v9

    .line 298
    .line 299
    goto/16 :goto_8

    .line 300
    .line 301
    :cond_6
    const-string v0, "Context is required to resolve the file uri of the icon: "

    .line 302
    .line 303
    invoke-virtual {v12}, Landroidx/core/graphics/drawable/IconCompat;->c()Landroid/net/Uri;

    .line 304
    .line 305
    .line 306
    move-result-object v1

    .line 307
    invoke-static {v1, v0}, Lkk;->g(Ljava/lang/Object;Ljava/lang/String;)V

    .line 308
    .line 309
    .line 310
    throw v18

    .line 311
    :pswitch_2
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 312
    .line 313
    iget-object v7, v12, Landroidx/core/graphics/drawable/IconCompat;->b:Ljava/lang/Object;

    .line 314
    .line 315
    move-object/from16 v19, v4

    .line 316
    .line 317
    const/16 v4, 0x1a

    .line 318
    .line 319
    if-lt v0, v4, :cond_7

    .line 320
    .line 321
    check-cast v7, Landroid/graphics/Bitmap;

    .line 322
    .line 323
    invoke-static {v7}, Lx6;->b(Landroid/graphics/Bitmap;)Landroid/graphics/drawable/Icon;

    .line 324
    .line 325
    .line 326
    move-result-object v0

    .line 327
    move-object/from16 v25, v3

    .line 328
    .line 329
    goto :goto_5

    .line 330
    :cond_7
    check-cast v7, Landroid/graphics/Bitmap;

    .line 331
    .line 332
    invoke-virtual {v7}, Landroid/graphics/Bitmap;->getWidth()I

    .line 333
    .line 334
    .line 335
    move-result v0

    .line 336
    invoke-virtual {v7}, Landroid/graphics/Bitmap;->getHeight()I

    .line 337
    .line 338
    .line 339
    move-result v4

    .line 340
    invoke-static {v0, v4}, Ljava/lang/Math;->min(II)I

    .line 341
    .line 342
    .line 343
    move-result v0

    .line 344
    int-to-float v0, v0

    .line 345
    const v4, 0x3f2aaaab

    .line 346
    .line 347
    .line 348
    mul-float/2addr v0, v4

    .line 349
    float-to-int v0, v0

    .line 350
    sget-object v4, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 351
    .line 352
    invoke-static {v0, v0, v4}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;

    .line 353
    .line 354
    .line 355
    move-result-object v4

    .line 356
    move-object/from16 v20, v8

    .line 357
    .line 358
    new-instance v8, Landroid/graphics/Canvas;

    .line 359
    .line 360
    invoke-direct {v8, v4}, Landroid/graphics/Canvas;-><init>(Landroid/graphics/Bitmap;)V

    .line 361
    .line 362
    .line 363
    move-object/from16 v21, v4

    .line 364
    .line 365
    new-instance v4, Landroid/graphics/Paint;

    .line 366
    .line 367
    move/from16 v22, v9

    .line 368
    .line 369
    const/4 v9, 0x3

    .line 370
    invoke-direct {v4, v9}, Landroid/graphics/Paint;-><init>(I)V

    .line 371
    .line 372
    .line 373
    int-to-float v9, v0

    .line 374
    const/high16 v23, 0x3f000000    # 0.5f

    .line 375
    .line 376
    mul-float v9, v9, v23

    .line 377
    .line 378
    const v23, 0x3f6aaaab

    .line 379
    .line 380
    .line 381
    move/from16 v24, v0

    .line 382
    .line 383
    mul-float v0, v9, v23

    .line 384
    .line 385
    move-object/from16 v23, v5

    .line 386
    .line 387
    const/high16 v5, -0x1000000

    .line 388
    .line 389
    invoke-virtual {v4, v5}, Landroid/graphics/Paint;->setColor(I)V

    .line 390
    .line 391
    .line 392
    new-instance v5, Landroid/graphics/BitmapShader;

    .line 393
    .line 394
    move-object/from16 v25, v3

    .line 395
    .line 396
    sget-object v3, Landroid/graphics/Shader$TileMode;->CLAMP:Landroid/graphics/Shader$TileMode;

    .line 397
    .line 398
    invoke-direct {v5, v7, v3, v3}, Landroid/graphics/BitmapShader;-><init>(Landroid/graphics/Bitmap;Landroid/graphics/Shader$TileMode;Landroid/graphics/Shader$TileMode;)V

    .line 399
    .line 400
    .line 401
    new-instance v3, Landroid/graphics/Matrix;

    .line 402
    .line 403
    invoke-direct {v3}, Landroid/graphics/Matrix;-><init>()V

    .line 404
    .line 405
    .line 406
    invoke-virtual {v7}, Landroid/graphics/Bitmap;->getWidth()I

    .line 407
    .line 408
    .line 409
    move-result v26

    .line 410
    move-object/from16 v27, v7

    .line 411
    .line 412
    sub-int v7, v26, v24

    .line 413
    .line 414
    neg-int v7, v7

    .line 415
    int-to-float v7, v7

    .line 416
    const/high16 v26, 0x40000000    # 2.0f

    .line 417
    .line 418
    div-float v7, v7, v26

    .line 419
    .line 420
    invoke-virtual/range {v27 .. v27}, Landroid/graphics/Bitmap;->getHeight()I

    .line 421
    .line 422
    .line 423
    move-result v27

    .line 424
    move-object/from16 v28, v6

    .line 425
    .line 426
    sub-int v6, v27, v24

    .line 427
    .line 428
    neg-int v6, v6

    .line 429
    int-to-float v6, v6

    .line 430
    div-float v6, v6, v26

    .line 431
    .line 432
    invoke-virtual {v3, v7, v6}, Landroid/graphics/Matrix;->setTranslate(FF)V

    .line 433
    .line 434
    .line 435
    invoke-virtual {v5, v3}, Landroid/graphics/Shader;->setLocalMatrix(Landroid/graphics/Matrix;)V

    .line 436
    .line 437
    .line 438
    invoke-virtual {v4, v5}, Landroid/graphics/Paint;->setShader(Landroid/graphics/Shader;)Landroid/graphics/Shader;

    .line 439
    .line 440
    .line 441
    invoke-virtual {v8, v9, v9, v0, v4}, Landroid/graphics/Canvas;->drawCircle(FFFLandroid/graphics/Paint;)V

    .line 442
    .line 443
    .line 444
    move-object/from16 v3, v18

    .line 445
    .line 446
    invoke-virtual {v8, v3}, Landroid/graphics/Canvas;->setBitmap(Landroid/graphics/Bitmap;)V

    .line 447
    .line 448
    .line 449
    invoke-static/range {v21 .. v21}, Landroid/graphics/drawable/Icon;->createWithBitmap(Landroid/graphics/Bitmap;)Landroid/graphics/drawable/Icon;

    .line 450
    .line 451
    .line 452
    move-result-object v0

    .line 453
    goto/16 :goto_8

    .line 454
    .line 455
    :pswitch_3
    move-object/from16 v25, v3

    .line 456
    .line 457
    move-object/from16 v19, v4

    .line 458
    .line 459
    move-object/from16 v23, v5

    .line 460
    .line 461
    move-object/from16 v28, v6

    .line 462
    .line 463
    move-object/from16 v20, v8

    .line 464
    .line 465
    move/from16 v22, v9

    .line 466
    .line 467
    iget-object v0, v12, Landroidx/core/graphics/drawable/IconCompat;->b:Ljava/lang/Object;

    .line 468
    .line 469
    check-cast v0, Ljava/lang/String;

    .line 470
    .line 471
    invoke-static {v0}, Landroid/graphics/drawable/Icon;->createWithContentUri(Ljava/lang/String;)Landroid/graphics/drawable/Icon;

    .line 472
    .line 473
    .line 474
    move-result-object v0

    .line 475
    goto/16 :goto_8

    .line 476
    .line 477
    :pswitch_4
    move-object/from16 v25, v3

    .line 478
    .line 479
    move-object/from16 v19, v4

    .line 480
    .line 481
    move-object/from16 v23, v5

    .line 482
    .line 483
    move-object/from16 v28, v6

    .line 484
    .line 485
    move-object/from16 v20, v8

    .line 486
    .line 487
    move/from16 v22, v9

    .line 488
    .line 489
    iget-object v0, v12, Landroidx/core/graphics/drawable/IconCompat;->b:Ljava/lang/Object;

    .line 490
    .line 491
    check-cast v0, [B

    .line 492
    .line 493
    iget v3, v12, Landroidx/core/graphics/drawable/IconCompat;->e:I

    .line 494
    .line 495
    iget v4, v12, Landroidx/core/graphics/drawable/IconCompat;->f:I

    .line 496
    .line 497
    invoke-static {v0, v3, v4}, Landroid/graphics/drawable/Icon;->createWithData([BII)Landroid/graphics/drawable/Icon;

    .line 498
    .line 499
    .line 500
    move-result-object v0

    .line 501
    goto/16 :goto_8

    .line 502
    .line 503
    :pswitch_5
    move-object/from16 v25, v3

    .line 504
    .line 505
    move-object/from16 v19, v4

    .line 506
    .line 507
    move-object/from16 v23, v5

    .line 508
    .line 509
    move-object/from16 v28, v6

    .line 510
    .line 511
    move-object/from16 v20, v8

    .line 512
    .line 513
    move/from16 v22, v9

    .line 514
    .line 515
    const/4 v3, -0x1

    .line 516
    if-ne v0, v3, :cond_9

    .line 517
    .line 518
    iget-object v0, v12, Landroidx/core/graphics/drawable/IconCompat;->b:Ljava/lang/Object;

    .line 519
    .line 520
    const-string v3, "Unable to get icon package"

    .line 521
    .line 522
    sget v4, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 523
    .line 524
    const/16 v5, 0x1c

    .line 525
    .line 526
    if-lt v4, v5, :cond_8

    .line 527
    .line 528
    invoke-static {v0}, Ll60;->h(Ljava/lang/Object;)Ljava/lang/String;

    .line 529
    .line 530
    .line 531
    move-result-object v0

    .line 532
    goto :goto_7

    .line 533
    :cond_8
    :try_start_0
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 534
    .line 535
    .line 536
    move-result-object v4

    .line 537
    const-string v5, "getResPackage"

    .line 538
    .line 539
    const/4 v6, 0x0

    .line 540
    invoke-virtual {v4, v5, v6}, Ljava/lang/Class;->getMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 541
    .line 542
    .line 543
    move-result-object v4

    .line 544
    invoke-virtual {v4, v0, v6}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 545
    .line 546
    .line 547
    move-result-object v0

    .line 548
    check-cast v0, Ljava/lang/String;
    :try_end_0
    .catch Ljava/lang/IllegalAccessException; {:try_start_0 .. :try_end_0} :catch_2
    .catch Ljava/lang/reflect/InvocationTargetException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/NoSuchMethodException; {:try_start_0 .. :try_end_0} :catch_0

    .line 549
    .line 550
    goto :goto_7

    .line 551
    :catch_0
    move-exception v0

    .line 552
    invoke-static {v7, v3, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 553
    .line 554
    .line 555
    goto :goto_6

    .line 556
    :catch_1
    move-exception v0

    .line 557
    invoke-static {v7, v3, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 558
    .line 559
    .line 560
    goto :goto_6

    .line 561
    :catch_2
    move-exception v0

    .line 562
    invoke-static {v7, v3, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 563
    .line 564
    .line 565
    :goto_6
    const/4 v0, 0x0

    .line 566
    goto :goto_7

    .line 567
    :cond_9
    const/4 v4, 0x2

    .line 568
    if-ne v0, v4, :cond_b

    .line 569
    .line 570
    iget-object v0, v12, Landroidx/core/graphics/drawable/IconCompat;->j:Ljava/lang/String;

    .line 571
    .line 572
    if-eqz v0, :cond_a

    .line 573
    .line 574
    invoke-static {v0}, Landroid/text/TextUtils;->isEmpty(Ljava/lang/CharSequence;)Z

    .line 575
    .line 576
    .line 577
    move-result v0

    .line 578
    if-nez v0, :cond_a

    .line 579
    .line 580
    iget-object v0, v12, Landroidx/core/graphics/drawable/IconCompat;->j:Ljava/lang/String;

    .line 581
    .line 582
    goto :goto_7

    .line 583
    :cond_a
    iget-object v0, v12, Landroidx/core/graphics/drawable/IconCompat;->b:Ljava/lang/Object;

    .line 584
    .line 585
    check-cast v0, Ljava/lang/String;

    .line 586
    .line 587
    const-string v5, ":"

    .line 588
    .line 589
    invoke-virtual {v0, v5, v3}, Ljava/lang/String;->split(Ljava/lang/String;I)[Ljava/lang/String;

    .line 590
    .line 591
    .line 592
    move-result-object v0

    .line 593
    aget-object v0, v0, v16

    .line 594
    .line 595
    :goto_7
    iget v3, v12, Landroidx/core/graphics/drawable/IconCompat;->e:I

    .line 596
    .line 597
    invoke-static {v0, v3}, Landroid/graphics/drawable/Icon;->createWithResource(Ljava/lang/String;I)Landroid/graphics/drawable/Icon;

    .line 598
    .line 599
    .line 600
    move-result-object v0

    .line 601
    goto :goto_8

    .line 602
    :cond_b
    const-string v0, "called getResPackage() on "

    .line 603
    .line 604
    invoke-static {v12, v0}, Lkk;->s(Ljava/lang/Object;Ljava/lang/String;)V

    .line 605
    .line 606
    .line 607
    const/16 v18, 0x0

    .line 608
    .line 609
    throw v18

    .line 610
    :pswitch_6
    move-object/from16 v25, v3

    .line 611
    .line 612
    move-object/from16 v19, v4

    .line 613
    .line 614
    move-object/from16 v23, v5

    .line 615
    .line 616
    move-object/from16 v28, v6

    .line 617
    .line 618
    move-object/from16 v20, v8

    .line 619
    .line 620
    move/from16 v22, v9

    .line 621
    .line 622
    iget-object v0, v12, Landroidx/core/graphics/drawable/IconCompat;->b:Ljava/lang/Object;

    .line 623
    .line 624
    check-cast v0, Landroid/graphics/Bitmap;

    .line 625
    .line 626
    invoke-static {v0}, Landroid/graphics/drawable/Icon;->createWithBitmap(Landroid/graphics/Bitmap;)Landroid/graphics/drawable/Icon;

    .line 627
    .line 628
    .line 629
    move-result-object v0

    .line 630
    :goto_8
    iget-object v3, v12, Landroidx/core/graphics/drawable/IconCompat;->g:Landroid/content/res/ColorStateList;

    .line 631
    .line 632
    if-eqz v3, :cond_c

    .line 633
    .line 634
    invoke-virtual {v0, v3}, Landroid/graphics/drawable/Icon;->setTintList(Landroid/content/res/ColorStateList;)Landroid/graphics/drawable/Icon;

    .line 635
    .line 636
    .line 637
    :cond_c
    iget-object v3, v12, Landroidx/core/graphics/drawable/IconCompat;->h:Landroid/graphics/PorterDuff$Mode;

    .line 638
    .line 639
    sget-object v5, Landroidx/core/graphics/drawable/IconCompat;->k:Landroid/graphics/PorterDuff$Mode;

    .line 640
    .line 641
    if-eq v3, v5, :cond_e

    .line 642
    .line 643
    invoke-virtual {v0, v3}, Landroid/graphics/drawable/Icon;->setTintMode(Landroid/graphics/PorterDuff$Mode;)Landroid/graphics/drawable/Icon;

    .line 644
    .line 645
    .line 646
    goto :goto_9

    .line 647
    :pswitch_7
    move-object/from16 v25, v3

    .line 648
    .line 649
    move-object/from16 v19, v4

    .line 650
    .line 651
    move-object/from16 v23, v5

    .line 652
    .line 653
    move-object/from16 v28, v6

    .line 654
    .line 655
    move-object/from16 v20, v8

    .line 656
    .line 657
    move/from16 v22, v9

    .line 658
    .line 659
    iget-object v0, v12, Landroidx/core/graphics/drawable/IconCompat;->b:Ljava/lang/Object;

    .line 660
    .line 661
    check-cast v0, Landroid/graphics/drawable/Icon;

    .line 662
    .line 663
    goto :goto_9

    .line 664
    :cond_d
    move-object/from16 v25, v3

    .line 665
    .line 666
    move-object/from16 v19, v4

    .line 667
    .line 668
    move-object/from16 v23, v5

    .line 669
    .line 670
    move-object/from16 v28, v6

    .line 671
    .line 672
    move-object/from16 v20, v8

    .line 673
    .line 674
    move/from16 v22, v9

    .line 675
    .line 676
    const/4 v0, 0x0

    .line 677
    :cond_e
    :goto_9
    iget-object v3, v13, Luw1;->f:Ljava/lang/CharSequence;

    .line 678
    .line 679
    iget-object v5, v13, Luw1;->g:Landroid/app/PendingIntent;

    .line 680
    .line 681
    invoke-direct {v10, v0, v3, v5}, Landroid/app/Notification$Action$Builder;-><init>(Landroid/graphics/drawable/Icon;Ljava/lang/CharSequence;Landroid/app/PendingIntent;)V

    .line 682
    .line 683
    .line 684
    if-eqz v15, :cond_f

    .line 685
    .line 686
    new-instance v0, Landroid/os/Bundle;

    .line 687
    .line 688
    invoke-direct {v0, v15}, Landroid/os/Bundle;-><init>(Landroid/os/Bundle;)V

    .line 689
    .line 690
    .line 691
    goto :goto_a

    .line 692
    :cond_f
    new-instance v0, Landroid/os/Bundle;

    .line 693
    .line 694
    invoke-direct {v0}, Landroid/os/Bundle;-><init>()V

    .line 695
    .line 696
    .line 697
    :goto_a
    invoke-virtual {v0, v14, v11}, Landroid/os/BaseBundle;->putBoolean(Ljava/lang/String;Z)V

    .line 698
    .line 699
    .line 700
    invoke-virtual {v10, v11}, Landroid/app/Notification$Action$Builder;->setAllowGeneratedReplies(Z)Landroid/app/Notification$Action$Builder;

    .line 701
    .line 702
    .line 703
    const-string v3, "android.support.action.semanticAction"

    .line 704
    .line 705
    move/from16 v5, v16

    .line 706
    .line 707
    invoke-virtual {v0, v3, v5}, Landroid/os/BaseBundle;->putInt(Ljava/lang/String;I)V

    .line 708
    .line 709
    .line 710
    sget v3, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 711
    .line 712
    const/16 v5, 0x1c

    .line 713
    .line 714
    if-lt v3, v5, :cond_10

    .line 715
    .line 716
    invoke-static {v10}, Ll60;->s(Landroid/app/Notification$Action$Builder;)V

    .line 717
    .line 718
    .line 719
    :cond_10
    const/16 v5, 0x1d

    .line 720
    .line 721
    if-lt v3, v5, :cond_11

    .line 722
    .line 723
    invoke-static {v10}, Ly6;->m(Landroid/app/Notification$Action$Builder;)V

    .line 724
    .line 725
    .line 726
    :cond_11
    const/16 v5, 0x1f

    .line 727
    .line 728
    if-lt v3, v5, :cond_12

    .line 729
    .line 730
    invoke-static {v10}, La7;->c(Landroid/app/Notification$Action$Builder;)V

    .line 731
    .line 732
    .line 733
    :cond_12
    const-string v3, "android.support.action.showsUserInterface"

    .line 734
    .line 735
    iget-boolean v5, v13, Luw1;->d:Z

    .line 736
    .line 737
    invoke-virtual {v0, v3, v5}, Landroid/os/BaseBundle;->putBoolean(Ljava/lang/String;Z)V

    .line 738
    .line 739
    .line 740
    invoke-virtual {v10, v0}, Landroid/app/Notification$Action$Builder;->addExtras(Landroid/os/Bundle;)Landroid/app/Notification$Action$Builder;

    .line 741
    .line 742
    .line 743
    iget-object v0, v1, Lag3;->X:Ljava/lang/Object;

    .line 744
    .line 745
    check-cast v0, Landroid/app/Notification$Builder;

    .line 746
    .line 747
    invoke-virtual {v10}, Landroid/app/Notification$Action$Builder;->build()Landroid/app/Notification$Action;

    .line 748
    .line 749
    .line 750
    move-result-object v3

    .line 751
    invoke-virtual {v0, v3}, Landroid/app/Notification$Builder;->addAction(Landroid/app/Notification$Action;)Landroid/app/Notification$Builder;

    .line 752
    .line 753
    .line 754
    move/from16 v0, v17

    .line 755
    .line 756
    move-object/from16 v4, v19

    .line 757
    .line 758
    move-object/from16 v8, v20

    .line 759
    .line 760
    move/from16 v9, v22

    .line 761
    .line 762
    move-object/from16 v5, v23

    .line 763
    .line 764
    move-object/from16 v3, v25

    .line 765
    .line 766
    move-object/from16 v6, v28

    .line 767
    .line 768
    const/4 v10, 0x0

    .line 769
    const/4 v12, 0x0

    .line 770
    goto/16 :goto_4

    .line 771
    .line 772
    :cond_13
    move-object/from16 v25, v3

    .line 773
    .line 774
    move-object/from16 v19, v4

    .line 775
    .line 776
    move-object/from16 v23, v5

    .line 777
    .line 778
    move-object/from16 v28, v6

    .line 779
    .line 780
    iget-object v0, v2, Lvw1;->p:Landroid/os/Bundle;

    .line 781
    .line 782
    if-eqz v0, :cond_14

    .line 783
    .line 784
    iget-object v3, v1, Lag3;->Z:Ljava/lang/Object;

    .line 785
    .line 786
    check-cast v3, Landroid/os/Bundle;

    .line 787
    .line 788
    invoke-virtual {v3, v0}, Landroid/os/Bundle;->putAll(Landroid/os/Bundle;)V

    .line 789
    .line 790
    .line 791
    :cond_14
    iget-object v0, v1, Lag3;->X:Ljava/lang/Object;

    .line 792
    .line 793
    check-cast v0, Landroid/app/Notification$Builder;

    .line 794
    .line 795
    iget-boolean v3, v2, Lvw1;->i:Z

    .line 796
    .line 797
    invoke-virtual {v0, v3}, Landroid/app/Notification$Builder;->setShowWhen(Z)Landroid/app/Notification$Builder;

    .line 798
    .line 799
    .line 800
    iget-object v0, v1, Lag3;->X:Ljava/lang/Object;

    .line 801
    .line 802
    check-cast v0, Landroid/app/Notification$Builder;

    .line 803
    .line 804
    iget-boolean v3, v2, Lvw1;->n:Z

    .line 805
    .line 806
    invoke-virtual {v0, v3}, Landroid/app/Notification$Builder;->setLocalOnly(Z)Landroid/app/Notification$Builder;

    .line 807
    .line 808
    .line 809
    iget-object v0, v1, Lag3;->X:Ljava/lang/Object;

    .line 810
    .line 811
    check-cast v0, Landroid/app/Notification$Builder;

    .line 812
    .line 813
    const/4 v3, 0x0

    .line 814
    invoke-virtual {v0, v3}, Landroid/app/Notification$Builder;->setGroup(Ljava/lang/String;)Landroid/app/Notification$Builder;

    .line 815
    .line 816
    .line 817
    iget-object v0, v1, Lag3;->X:Ljava/lang/Object;

    .line 818
    .line 819
    check-cast v0, Landroid/app/Notification$Builder;

    .line 820
    .line 821
    invoke-virtual {v0, v3}, Landroid/app/Notification$Builder;->setSortKey(Ljava/lang/String;)Landroid/app/Notification$Builder;

    .line 822
    .line 823
    .line 824
    iget-object v0, v1, Lag3;->X:Ljava/lang/Object;

    .line 825
    .line 826
    check-cast v0, Landroid/app/Notification$Builder;

    .line 827
    .line 828
    const/4 v5, 0x0

    .line 829
    invoke-virtual {v0, v5}, Landroid/app/Notification$Builder;->setGroupSummary(Z)Landroid/app/Notification$Builder;

    .line 830
    .line 831
    .line 832
    iget-object v0, v1, Lag3;->X:Ljava/lang/Object;

    .line 833
    .line 834
    check-cast v0, Landroid/app/Notification$Builder;

    .line 835
    .line 836
    iget-object v3, v2, Lvw1;->o:Ljava/lang/String;

    .line 837
    .line 838
    invoke-virtual {v0, v3}, Landroid/app/Notification$Builder;->setCategory(Ljava/lang/String;)Landroid/app/Notification$Builder;

    .line 839
    .line 840
    .line 841
    iget-object v0, v1, Lag3;->X:Ljava/lang/Object;

    .line 842
    .line 843
    check-cast v0, Landroid/app/Notification$Builder;

    .line 844
    .line 845
    invoke-virtual {v0, v5}, Landroid/app/Notification$Builder;->setColor(I)Landroid/app/Notification$Builder;

    .line 846
    .line 847
    .line 848
    iget-object v0, v1, Lag3;->X:Ljava/lang/Object;

    .line 849
    .line 850
    check-cast v0, Landroid/app/Notification$Builder;

    .line 851
    .line 852
    invoke-virtual {v0, v5}, Landroid/app/Notification$Builder;->setVisibility(I)Landroid/app/Notification$Builder;

    .line 853
    .line 854
    .line 855
    iget-object v0, v1, Lag3;->X:Ljava/lang/Object;

    .line 856
    .line 857
    check-cast v0, Landroid/app/Notification$Builder;

    .line 858
    .line 859
    const/4 v3, 0x0

    .line 860
    invoke-virtual {v0, v3}, Landroid/app/Notification$Builder;->setPublicVersion(Landroid/app/Notification;)Landroid/app/Notification$Builder;

    .line 861
    .line 862
    .line 863
    iget-object v0, v1, Lag3;->X:Ljava/lang/Object;

    .line 864
    .line 865
    check-cast v0, Landroid/app/Notification$Builder;

    .line 866
    .line 867
    move-object/from16 v3, v28

    .line 868
    .line 869
    iget-object v4, v3, Landroid/app/Notification;->sound:Landroid/net/Uri;

    .line 870
    .line 871
    iget-object v3, v3, Landroid/app/Notification;->audioAttributes:Landroid/media/AudioAttributes;

    .line 872
    .line 873
    invoke-virtual {v0, v4, v3}, Landroid/app/Notification$Builder;->setSound(Landroid/net/Uri;Landroid/media/AudioAttributes;)Landroid/app/Notification$Builder;

    .line 874
    .line 875
    .line 876
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 877
    .line 878
    const/16 v5, 0x1c

    .line 879
    .line 880
    if-ge v0, v5, :cond_19

    .line 881
    .line 882
    if-nez v19, :cond_15

    .line 883
    .line 884
    const/4 v0, 0x0

    .line 885
    goto :goto_b

    .line 886
    :cond_15
    new-instance v0, Ljava/util/ArrayList;

    .line 887
    .line 888
    invoke-virtual/range {v19 .. v19}, Ljava/util/ArrayList;->size()I

    .line 889
    .line 890
    .line 891
    move-result v3

    .line 892
    invoke-direct {v0, v3}, Ljava/util/ArrayList;-><init>(I)V

    .line 893
    .line 894
    .line 895
    invoke-virtual/range {v19 .. v19}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 896
    .line 897
    .line 898
    move-result-object v3

    .line 899
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 900
    .line 901
    .line 902
    move-result v4

    .line 903
    if-nez v4, :cond_18

    .line 904
    .line 905
    :goto_b
    if-nez v0, :cond_16

    .line 906
    .line 907
    move-object/from16 v3, v25

    .line 908
    .line 909
    goto :goto_d

    .line 910
    :cond_16
    if-nez v25, :cond_17

    .line 911
    .line 912
    :goto_c
    move-object v3, v0

    .line 913
    goto :goto_d

    .line 914
    :cond_17
    new-instance v3, Lab;

    .line 915
    .line 916
    invoke-interface {v0}, Ljava/util/List;->size()I

    .line 917
    .line 918
    .line 919
    move-result v4

    .line 920
    invoke-virtual/range {v25 .. v25}, Ljava/util/ArrayList;->size()I

    .line 921
    .line 922
    .line 923
    move-result v5

    .line 924
    add-int/2addr v5, v4

    .line 925
    invoke-direct {v3, v5}, Lab;-><init>(I)V

    .line 926
    .line 927
    .line 928
    invoke-virtual {v3, v0}, Lab;->addAll(Ljava/util/Collection;)Z

    .line 929
    .line 930
    .line 931
    move-object/from16 v4, v25

    .line 932
    .line 933
    invoke-virtual {v3, v4}, Lab;->addAll(Ljava/util/Collection;)Z

    .line 934
    .line 935
    .line 936
    new-instance v0, Ljava/util/ArrayList;

    .line 937
    .line 938
    invoke-direct {v0, v3}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 939
    .line 940
    .line 941
    goto :goto_c

    .line 942
    :cond_18
    invoke-static {v3}, Lo50;->k(Ljava/util/Iterator;)Ljava/lang/ClassCastException;

    .line 943
    .line 944
    .line 945
    move-result-object v0

    .line 946
    throw v0

    .line 947
    :cond_19
    move-object/from16 v4, v25

    .line 948
    .line 949
    move-object v3, v4

    .line 950
    :goto_d
    if-eqz v3, :cond_1a

    .line 951
    .line 952
    invoke-interface {v3}, Ljava/util/List;->isEmpty()Z

    .line 953
    .line 954
    .line 955
    move-result v0

    .line 956
    if-nez v0, :cond_1a

    .line 957
    .line 958
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 959
    .line 960
    .line 961
    move-result v0

    .line 962
    const/4 v4, 0x0

    .line 963
    :goto_e
    if-ge v4, v0, :cond_1a

    .line 964
    .line 965
    invoke-virtual {v3, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 966
    .line 967
    .line 968
    move-result-object v5

    .line 969
    add-int/lit8 v4, v4, 0x1

    .line 970
    .line 971
    check-cast v5, Ljava/lang/String;

    .line 972
    .line 973
    iget-object v6, v1, Lag3;->X:Ljava/lang/Object;

    .line 974
    .line 975
    check-cast v6, Landroid/app/Notification$Builder;

    .line 976
    .line 977
    invoke-virtual {v6, v5}, Landroid/app/Notification$Builder;->addPerson(Ljava/lang/String;)Landroid/app/Notification$Builder;

    .line 978
    .line 979
    .line 980
    goto :goto_e

    .line 981
    :cond_1a
    invoke-virtual/range {v23 .. v23}, Ljava/util/ArrayList;->size()I

    .line 982
    .line 983
    .line 984
    move-result v0

    .line 985
    if-lez v0, :cond_22

    .line 986
    .line 987
    iget-object v0, v2, Lvw1;->p:Landroid/os/Bundle;

    .line 988
    .line 989
    if-nez v0, :cond_1b

    .line 990
    .line 991
    new-instance v0, Landroid/os/Bundle;

    .line 992
    .line 993
    invoke-direct {v0}, Landroid/os/Bundle;-><init>()V

    .line 994
    .line 995
    .line 996
    iput-object v0, v2, Lvw1;->p:Landroid/os/Bundle;

    .line 997
    .line 998
    :cond_1b
    const-string v3, "android.car.EXTENSIONS"

    .line 999
    .line 1000
    invoke-virtual {v0, v3}, Landroid/os/Bundle;->getBundle(Ljava/lang/String;)Landroid/os/Bundle;

    .line 1001
    .line 1002
    .line 1003
    move-result-object v0

    .line 1004
    if-nez v0, :cond_1c

    .line 1005
    .line 1006
    new-instance v0, Landroid/os/Bundle;

    .line 1007
    .line 1008
    invoke-direct {v0}, Landroid/os/Bundle;-><init>()V

    .line 1009
    .line 1010
    .line 1011
    :cond_1c
    new-instance v4, Landroid/os/Bundle;

    .line 1012
    .line 1013
    invoke-direct {v4, v0}, Landroid/os/Bundle;-><init>(Landroid/os/Bundle;)V

    .line 1014
    .line 1015
    .line 1016
    new-instance v5, Landroid/os/Bundle;

    .line 1017
    .line 1018
    invoke-direct {v5}, Landroid/os/Bundle;-><init>()V

    .line 1019
    .line 1020
    .line 1021
    const/4 v6, 0x0

    .line 1022
    :goto_f
    invoke-virtual/range {v23 .. v23}, Ljava/util/ArrayList;->size()I

    .line 1023
    .line 1024
    .line 1025
    move-result v7

    .line 1026
    if-ge v6, v7, :cond_20

    .line 1027
    .line 1028
    invoke-static {v6}, Ljava/lang/Integer;->toString(I)Ljava/lang/String;

    .line 1029
    .line 1030
    .line 1031
    move-result-object v7

    .line 1032
    move-object/from16 v8, v23

    .line 1033
    .line 1034
    invoke-virtual {v8, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 1035
    .line 1036
    .line 1037
    move-result-object v9

    .line 1038
    check-cast v9, Luw1;

    .line 1039
    .line 1040
    new-instance v10, Landroid/os/Bundle;

    .line 1041
    .line 1042
    invoke-direct {v10}, Landroid/os/Bundle;-><init>()V

    .line 1043
    .line 1044
    .line 1045
    iget-object v11, v9, Luw1;->b:Landroidx/core/graphics/drawable/IconCompat;

    .line 1046
    .line 1047
    if-nez v11, :cond_1d

    .line 1048
    .line 1049
    iget v12, v9, Luw1;->e:I

    .line 1050
    .line 1051
    if-eqz v12, :cond_1d

    .line 1052
    .line 1053
    invoke-static {v12}, Landroidx/core/graphics/drawable/IconCompat;->a(I)Landroidx/core/graphics/drawable/IconCompat;

    .line 1054
    .line 1055
    .line 1056
    move-result-object v11

    .line 1057
    iput-object v11, v9, Luw1;->b:Landroidx/core/graphics/drawable/IconCompat;

    .line 1058
    .line 1059
    :cond_1d
    iget-object v12, v9, Luw1;->a:Landroid/os/Bundle;

    .line 1060
    .line 1061
    if-eqz v11, :cond_1e

    .line 1062
    .line 1063
    invoke-virtual {v11}, Landroidx/core/graphics/drawable/IconCompat;->b()I

    .line 1064
    .line 1065
    .line 1066
    move-result v11

    .line 1067
    goto :goto_10

    .line 1068
    :cond_1e
    const/4 v11, 0x0

    .line 1069
    :goto_10
    const-string v13, "icon"

    .line 1070
    .line 1071
    invoke-virtual {v10, v13, v11}, Landroid/os/BaseBundle;->putInt(Ljava/lang/String;I)V

    .line 1072
    .line 1073
    .line 1074
    const-string v11, "title"

    .line 1075
    .line 1076
    iget-object v13, v9, Luw1;->f:Ljava/lang/CharSequence;

    .line 1077
    .line 1078
    invoke-virtual {v10, v11, v13}, Landroid/os/Bundle;->putCharSequence(Ljava/lang/String;Ljava/lang/CharSequence;)V

    .line 1079
    .line 1080
    .line 1081
    const-string v11, "actionIntent"

    .line 1082
    .line 1083
    iget-object v13, v9, Luw1;->g:Landroid/app/PendingIntent;

    .line 1084
    .line 1085
    invoke-virtual {v10, v11, v13}, Landroid/os/Bundle;->putParcelable(Ljava/lang/String;Landroid/os/Parcelable;)V

    .line 1086
    .line 1087
    .line 1088
    if-eqz v12, :cond_1f

    .line 1089
    .line 1090
    new-instance v11, Landroid/os/Bundle;

    .line 1091
    .line 1092
    invoke-direct {v11, v12}, Landroid/os/Bundle;-><init>(Landroid/os/Bundle;)V

    .line 1093
    .line 1094
    .line 1095
    goto :goto_11

    .line 1096
    :cond_1f
    new-instance v11, Landroid/os/Bundle;

    .line 1097
    .line 1098
    invoke-direct {v11}, Landroid/os/Bundle;-><init>()V

    .line 1099
    .line 1100
    .line 1101
    :goto_11
    iget-boolean v12, v9, Luw1;->c:Z

    .line 1102
    .line 1103
    invoke-virtual {v11, v14, v12}, Landroid/os/BaseBundle;->putBoolean(Ljava/lang/String;Z)V

    .line 1104
    .line 1105
    .line 1106
    const-string v12, "extras"

    .line 1107
    .line 1108
    invoke-virtual {v10, v12, v11}, Landroid/os/Bundle;->putBundle(Ljava/lang/String;Landroid/os/Bundle;)V

    .line 1109
    .line 1110
    .line 1111
    const-string v11, "remoteInputs"

    .line 1112
    .line 1113
    const/4 v12, 0x0

    .line 1114
    invoke-virtual {v10, v11, v12}, Landroid/os/Bundle;->putParcelableArray(Ljava/lang/String;[Landroid/os/Parcelable;)V

    .line 1115
    .line 1116
    .line 1117
    const-string v11, "showsUserInterface"

    .line 1118
    .line 1119
    iget-boolean v9, v9, Luw1;->d:Z

    .line 1120
    .line 1121
    invoke-virtual {v10, v11, v9}, Landroid/os/BaseBundle;->putBoolean(Ljava/lang/String;Z)V

    .line 1122
    .line 1123
    .line 1124
    const-string v9, "semanticAction"

    .line 1125
    .line 1126
    const/4 v11, 0x0

    .line 1127
    invoke-virtual {v10, v9, v11}, Landroid/os/BaseBundle;->putInt(Ljava/lang/String;I)V

    .line 1128
    .line 1129
    .line 1130
    invoke-virtual {v5, v7, v10}, Landroid/os/Bundle;->putBundle(Ljava/lang/String;Landroid/os/Bundle;)V

    .line 1131
    .line 1132
    .line 1133
    add-int/lit8 v6, v6, 0x1

    .line 1134
    .line 1135
    move-object/from16 v23, v8

    .line 1136
    .line 1137
    goto :goto_f

    .line 1138
    :cond_20
    const-string v6, "invisible_actions"

    .line 1139
    .line 1140
    invoke-virtual {v0, v6, v5}, Landroid/os/Bundle;->putBundle(Ljava/lang/String;Landroid/os/Bundle;)V

    .line 1141
    .line 1142
    .line 1143
    invoke-virtual {v4, v6, v5}, Landroid/os/Bundle;->putBundle(Ljava/lang/String;Landroid/os/Bundle;)V

    .line 1144
    .line 1145
    .line 1146
    iget-object v5, v2, Lvw1;->p:Landroid/os/Bundle;

    .line 1147
    .line 1148
    if-nez v5, :cond_21

    .line 1149
    .line 1150
    new-instance v5, Landroid/os/Bundle;

    .line 1151
    .line 1152
    invoke-direct {v5}, Landroid/os/Bundle;-><init>()V

    .line 1153
    .line 1154
    .line 1155
    iput-object v5, v2, Lvw1;->p:Landroid/os/Bundle;

    .line 1156
    .line 1157
    :cond_21
    invoke-virtual {v5, v3, v0}, Landroid/os/Bundle;->putBundle(Ljava/lang/String;Landroid/os/Bundle;)V

    .line 1158
    .line 1159
    .line 1160
    iget-object v0, v1, Lag3;->Z:Ljava/lang/Object;

    .line 1161
    .line 1162
    check-cast v0, Landroid/os/Bundle;

    .line 1163
    .line 1164
    invoke-virtual {v0, v3, v4}, Landroid/os/Bundle;->putBundle(Ljava/lang/String;Landroid/os/Bundle;)V

    .line 1165
    .line 1166
    .line 1167
    :cond_22
    iget-object v0, v1, Lag3;->X:Ljava/lang/Object;

    .line 1168
    .line 1169
    check-cast v0, Landroid/app/Notification$Builder;

    .line 1170
    .line 1171
    iget-object v3, v2, Lvw1;->p:Landroid/os/Bundle;

    .line 1172
    .line 1173
    invoke-virtual {v0, v3}, Landroid/app/Notification$Builder;->setExtras(Landroid/os/Bundle;)Landroid/app/Notification$Builder;

    .line 1174
    .line 1175
    .line 1176
    iget-object v0, v1, Lag3;->X:Ljava/lang/Object;

    .line 1177
    .line 1178
    check-cast v0, Landroid/app/Notification$Builder;

    .line 1179
    .line 1180
    const/4 v3, 0x0

    .line 1181
    invoke-virtual {v0, v3}, Landroid/app/Notification$Builder;->setRemoteInputHistory([Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;

    .line 1182
    .line 1183
    .line 1184
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 1185
    .line 1186
    const/16 v4, 0x1a

    .line 1187
    .line 1188
    if-lt v0, v4, :cond_23

    .line 1189
    .line 1190
    iget-object v3, v1, Lag3;->X:Ljava/lang/Object;

    .line 1191
    .line 1192
    check-cast v3, Landroid/app/Notification$Builder;

    .line 1193
    .line 1194
    invoke-static {v3}, Lx6;->g(Landroid/app/Notification$Builder;)V

    .line 1195
    .line 1196
    .line 1197
    iget-object v3, v1, Lag3;->X:Ljava/lang/Object;

    .line 1198
    .line 1199
    check-cast v3, Landroid/app/Notification$Builder;

    .line 1200
    .line 1201
    invoke-static {v3}, Lx6;->m(Landroid/app/Notification$Builder;)V

    .line 1202
    .line 1203
    .line 1204
    iget-object v3, v1, Lag3;->X:Ljava/lang/Object;

    .line 1205
    .line 1206
    check-cast v3, Landroid/app/Notification$Builder;

    .line 1207
    .line 1208
    invoke-static {v3}, Lx6;->n(Landroid/app/Notification$Builder;)V

    .line 1209
    .line 1210
    .line 1211
    iget-object v3, v1, Lag3;->X:Ljava/lang/Object;

    .line 1212
    .line 1213
    check-cast v3, Landroid/app/Notification$Builder;

    .line 1214
    .line 1215
    invoke-static {v3}, Lx6;->o(Landroid/app/Notification$Builder;)V

    .line 1216
    .line 1217
    .line 1218
    iget-object v3, v1, Lag3;->X:Ljava/lang/Object;

    .line 1219
    .line 1220
    check-cast v3, Landroid/app/Notification$Builder;

    .line 1221
    .line 1222
    invoke-static {v3}, Lx6;->i(Landroid/app/Notification$Builder;)V

    .line 1223
    .line 1224
    .line 1225
    iget-object v3, v2, Lvw1;->q:Ljava/lang/String;

    .line 1226
    .line 1227
    invoke-static {v3}, Landroid/text/TextUtils;->isEmpty(Ljava/lang/CharSequence;)Z

    .line 1228
    .line 1229
    .line 1230
    move-result v3

    .line 1231
    if-nez v3, :cond_23

    .line 1232
    .line 1233
    iget-object v3, v1, Lag3;->X:Ljava/lang/Object;

    .line 1234
    .line 1235
    check-cast v3, Landroid/app/Notification$Builder;

    .line 1236
    .line 1237
    const/4 v6, 0x0

    .line 1238
    invoke-virtual {v3, v6}, Landroid/app/Notification$Builder;->setSound(Landroid/net/Uri;)Landroid/app/Notification$Builder;

    .line 1239
    .line 1240
    .line 1241
    move-result-object v3

    .line 1242
    const/4 v5, 0x0

    .line 1243
    invoke-virtual {v3, v5}, Landroid/app/Notification$Builder;->setDefaults(I)Landroid/app/Notification$Builder;

    .line 1244
    .line 1245
    .line 1246
    move-result-object v3

    .line 1247
    invoke-virtual {v3, v5, v5, v5}, Landroid/app/Notification$Builder;->setLights(III)Landroid/app/Notification$Builder;

    .line 1248
    .line 1249
    .line 1250
    move-result-object v3

    .line 1251
    invoke-virtual {v3, v6}, Landroid/app/Notification$Builder;->setVibrate([J)Landroid/app/Notification$Builder;

    .line 1252
    .line 1253
    .line 1254
    :cond_23
    const/16 v5, 0x1c

    .line 1255
    .line 1256
    if-lt v0, v5, :cond_24

    .line 1257
    .line 1258
    invoke-virtual/range {v19 .. v19}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 1259
    .line 1260
    .line 1261
    move-result-object v3

    .line 1262
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 1263
    .line 1264
    .line 1265
    move-result v4

    .line 1266
    if-eqz v4, :cond_24

    .line 1267
    .line 1268
    invoke-static {v3}, Lo50;->k(Ljava/util/Iterator;)Ljava/lang/ClassCastException;

    .line 1269
    .line 1270
    .line 1271
    move-result-object v0

    .line 1272
    throw v0

    .line 1273
    :cond_24
    const/16 v5, 0x1d

    .line 1274
    .line 1275
    if-lt v0, v5, :cond_25

    .line 1276
    .line 1277
    iget-object v3, v1, Lag3;->X:Ljava/lang/Object;

    .line 1278
    .line 1279
    check-cast v3, Landroid/app/Notification$Builder;

    .line 1280
    .line 1281
    iget-boolean v2, v2, Lvw1;->r:Z

    .line 1282
    .line 1283
    invoke-static {v3, v2}, Ly6;->k(Landroid/app/Notification$Builder;Z)V

    .line 1284
    .line 1285
    .line 1286
    iget-object v2, v1, Lag3;->X:Ljava/lang/Object;

    .line 1287
    .line 1288
    check-cast v2, Landroid/app/Notification$Builder;

    .line 1289
    .line 1290
    invoke-static {v2}, Ly6;->l(Landroid/app/Notification$Builder;)V

    .line 1291
    .line 1292
    .line 1293
    :cond_25
    const/16 v2, 0x24

    .line 1294
    .line 1295
    if-lt v0, v2, :cond_26

    .line 1296
    .line 1297
    iget-object v0, v1, Lag3;->X:Ljava/lang/Object;

    .line 1298
    .line 1299
    check-cast v0, Landroid/app/Notification$Builder;

    .line 1300
    .line 1301
    invoke-static {v0}, Le1;->e(Landroid/app/Notification$Builder;)V

    .line 1302
    .line 1303
    .line 1304
    :cond_26
    return-void

    .line 1305
    :pswitch_data_0
    .packed-switch -0x1
        :pswitch_7
        :pswitch_0
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
    .end packed-switch
.end method

.method public constructor <init>(Lxt;)V
    .locals 1

    const/4 v0, 0x7

    iput-byte v0, p0, Lag3;->W:B

    .line 1341
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lag3;->X:Ljava/lang/Object;

    .line 1342
    iget-object p1, p1, Lxt;->b:Lot;

    .line 1343
    sget-object v0, Landroid/hardware/camera2/CameraCharacteristics;->SENSOR_INFO_ACTIVE_ARRAY_SIZE:Landroid/hardware/camera2/CameraCharacteristics$Key;

    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    check-cast p1, Lio;

    invoke-virtual {p1, v0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    move-result-object p1

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    check-cast p1, Landroid/graphics/Rect;

    iput-object p1, p0, Lag3;->Z:Ljava/lang/Object;

    return-void
.end method

.method public static I(Landroid/text/Editable;Landroid/view/KeyEvent;Z)Z
    .locals 6

    .line 1
    invoke-virtual {p1}, Landroid/view/KeyEvent;->getMetaState()I

    .line 2
    .line 3
    .line 4
    move-result p1

    .line 5
    invoke-static {p1}, Landroid/view/KeyEvent;->metaStateHasNoModifiers(I)Z

    .line 6
    .line 7
    .line 8
    move-result p1

    .line 9
    const/4 v0, 0x0

    .line 10
    if-eqz p1, :cond_3

    .line 11
    .line 12
    invoke-static {p0}, Landroid/text/Selection;->getSelectionStart(Ljava/lang/CharSequence;)I

    .line 13
    .line 14
    .line 15
    move-result p1

    .line 16
    invoke-static {p0}, Landroid/text/Selection;->getSelectionEnd(Ljava/lang/CharSequence;)I

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    const/4 v2, -0x1

    .line 21
    if-eq p1, v2, :cond_3

    .line 22
    .line 23
    if-eq v1, v2, :cond_3

    .line 24
    .line 25
    if-ne p1, v1, :cond_3

    .line 26
    .line 27
    const-class v2, Ll03;

    .line 28
    .line 29
    invoke-interface {p0, p1, v1, v2}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object v1

    .line 33
    check-cast v1, [Ll03;

    .line 34
    .line 35
    if-eqz v1, :cond_3

    .line 36
    .line 37
    array-length v2, v1

    .line 38
    if-lez v2, :cond_3

    .line 39
    .line 40
    array-length v2, v1

    .line 41
    move v3, v0

    .line 42
    :goto_0
    if-ge v3, v2, :cond_3

    .line 43
    .line 44
    aget-object v4, v1, v3

    .line 45
    .line 46
    invoke-interface {p0, v4}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 47
    .line 48
    .line 49
    move-result v5

    .line 50
    invoke-interface {p0, v4}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 51
    .line 52
    .line 53
    move-result v4

    .line 54
    if-eqz p2, :cond_0

    .line 55
    .line 56
    if-eq v5, p1, :cond_2

    .line 57
    .line 58
    goto :goto_1

    .line 59
    :cond_0
    if-eq v4, p1, :cond_2

    .line 60
    .line 61
    :goto_1
    if-le p1, v5, :cond_1

    .line 62
    .line 63
    if-lt p1, v4, :cond_2

    .line 64
    .line 65
    :cond_1
    add-int/lit8 v3, v3, 0x1

    .line 66
    .line 67
    goto :goto_0

    .line 68
    :cond_2
    invoke-interface {p0, v5, v4}, Landroid/text/Editable;->delete(II)Landroid/text/Editable;

    .line 69
    .line 70
    .line 71
    const/4 p0, 0x1

    .line 72
    return p0

    .line 73
    :cond_3
    return v0
.end method

.method public static L(Lyu;)Lag3;
    .locals 2

    .line 1
    new-instance v0, Lag3;

    .line 2
    .line 3
    iget-object v1, p0, Lyu;->a:Ljava/util/LinkedHashSet;

    .line 4
    .line 5
    invoke-direct {v0, v1}, Lag3;-><init>(Ljava/util/LinkedHashSet;)V

    .line 6
    .line 7
    .line 8
    iget-object v1, p0, Lyu;->b:Ljava/lang/String;

    .line 9
    .line 10
    if-eqz v1, :cond_0

    .line 11
    .line 12
    iput-object v1, v0, Lag3;->Y:Ljava/lang/Object;

    .line 13
    .line 14
    :cond_0
    iget-object p0, p0, Lyu;->c:Ljava/lang/Integer;

    .line 15
    .line 16
    if-eqz p0, :cond_1

    .line 17
    .line 18
    iput-object p0, v0, Lag3;->Z:Ljava/lang/Object;

    .line 19
    .line 20
    :cond_1
    return-object v0
.end method

.method public static M(Landroid/content/Context;)Lag3;
    .locals 3

    .line 1
    sget-object v0, Lag3;->b0:Lag3;

    .line 2
    .line 3
    if-nez v0, :cond_1

    .line 4
    .line 5
    sget-object v0, Lag3;->c0:Ljava/lang/Object;

    .line 6
    .line 7
    monitor-enter v0

    .line 8
    :try_start_0
    sget-object v1, Lag3;->b0:Lag3;

    .line 9
    .line 10
    if-nez v1, :cond_0

    .line 11
    .line 12
    new-instance v1, Lag3;

    .line 13
    .line 14
    const/4 v2, 0x1

    .line 15
    invoke-direct {v1, p0, v2}, Lag3;-><init>(Landroid/content/Context;B)V

    .line 16
    .line 17
    .line 18
    sput-object v1, Lag3;->b0:Lag3;

    .line 19
    .line 20
    :cond_0
    monitor-exit v0

    .line 21
    goto :goto_1

    .line 22
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 23
    throw p0

    .line 24
    :catchall_0
    move-exception p0

    .line 25
    goto :goto_0

    .line 26
    :cond_1
    :goto_1
    sget-object p0, Lag3;->b0:Lag3;

    .line 27
    .line 28
    return-object p0
.end method

.method public static O(Lgk0;Landroid/text/Editable;IIZ)Z
    .locals 7

    .line 1
    const/4 v0, 0x0

    .line 2
    if-eqz p1, :cond_e

    .line 3
    .line 4
    if-ltz p2, :cond_e

    .line 5
    .line 6
    if-ltz p3, :cond_e

    .line 7
    .line 8
    invoke-static {p1}, Landroid/text/Selection;->getSelectionStart(Ljava/lang/CharSequence;)I

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    invoke-static {p1}, Landroid/text/Selection;->getSelectionEnd(Ljava/lang/CharSequence;)I

    .line 13
    .line 14
    .line 15
    move-result v2

    .line 16
    const/4 v3, -0x1

    .line 17
    if-eq v1, v3, :cond_e

    .line 18
    .line 19
    if-eq v2, v3, :cond_e

    .line 20
    .line 21
    if-ne v1, v2, :cond_e

    .line 22
    .line 23
    const/4 v4, 0x1

    .line 24
    if-eqz p4, :cond_b

    .line 25
    .line 26
    invoke-static {p2, v0}, Ljava/lang/Math;->max(II)I

    .line 27
    .line 28
    .line 29
    move-result p2

    .line 30
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 31
    .line 32
    .line 33
    move-result p4

    .line 34
    if-ltz v1, :cond_3

    .line 35
    .line 36
    if-lt p4, v1, :cond_3

    .line 37
    .line 38
    if-ltz p2, :cond_3

    .line 39
    .line 40
    :goto_0
    move p4, v0

    .line 41
    :goto_1
    if-eqz p2, :cond_4

    .line 42
    .line 43
    add-int/lit8 v1, v1, -0x1

    .line 44
    .line 45
    if-gez v1, :cond_0

    .line 46
    .line 47
    if-nez p4, :cond_3

    .line 48
    .line 49
    move v1, v0

    .line 50
    goto :goto_2

    .line 51
    :cond_0
    invoke-interface {p1, v1}, Ljava/lang/CharSequence;->charAt(I)C

    .line 52
    .line 53
    .line 54
    move-result v5

    .line 55
    if-eqz p4, :cond_1

    .line 56
    .line 57
    invoke-static {v5}, Ljava/lang/Character;->isHighSurrogate(C)Z

    .line 58
    .line 59
    .line 60
    move-result p4

    .line 61
    if-eqz p4, :cond_3

    .line 62
    .line 63
    add-int/lit8 p2, p2, -0x1

    .line 64
    .line 65
    goto :goto_0

    .line 66
    :cond_1
    invoke-static {v5}, Ljava/lang/Character;->isSurrogate(C)Z

    .line 67
    .line 68
    .line 69
    move-result v6

    .line 70
    if-nez v6, :cond_2

    .line 71
    .line 72
    add-int/lit8 p2, p2, -0x1

    .line 73
    .line 74
    goto :goto_1

    .line 75
    :cond_2
    invoke-static {v5}, Ljava/lang/Character;->isHighSurrogate(C)Z

    .line 76
    .line 77
    .line 78
    move-result p4

    .line 79
    if-nez p4, :cond_3

    .line 80
    .line 81
    move p4, v4

    .line 82
    goto :goto_1

    .line 83
    :cond_3
    move v1, v3

    .line 84
    :cond_4
    :goto_2
    invoke-static {p3, v0}, Ljava/lang/Math;->max(II)I

    .line 85
    .line 86
    .line 87
    move-result p2

    .line 88
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 89
    .line 90
    .line 91
    move-result p3

    .line 92
    if-ltz v2, :cond_9

    .line 93
    .line 94
    if-lt p3, v2, :cond_9

    .line 95
    .line 96
    if-ltz p2, :cond_9

    .line 97
    .line 98
    :goto_3
    move p4, v0

    .line 99
    :goto_4
    if-nez p2, :cond_5

    .line 100
    .line 101
    move p3, v2

    .line 102
    goto :goto_6

    .line 103
    :cond_5
    if-lt v2, p3, :cond_6

    .line 104
    .line 105
    if-eqz p4, :cond_a

    .line 106
    .line 107
    goto :goto_5

    .line 108
    :cond_6
    invoke-interface {p1, v2}, Ljava/lang/CharSequence;->charAt(I)C

    .line 109
    .line 110
    .line 111
    move-result v5

    .line 112
    if-eqz p4, :cond_7

    .line 113
    .line 114
    invoke-static {v5}, Ljava/lang/Character;->isLowSurrogate(C)Z

    .line 115
    .line 116
    .line 117
    move-result p4

    .line 118
    if-eqz p4, :cond_9

    .line 119
    .line 120
    add-int/lit8 p2, p2, -0x1

    .line 121
    .line 122
    add-int/lit8 v2, v2, 0x1

    .line 123
    .line 124
    goto :goto_3

    .line 125
    :cond_7
    invoke-static {v5}, Ljava/lang/Character;->isSurrogate(C)Z

    .line 126
    .line 127
    .line 128
    move-result v6

    .line 129
    if-nez v6, :cond_8

    .line 130
    .line 131
    add-int/lit8 p2, p2, -0x1

    .line 132
    .line 133
    add-int/lit8 v2, v2, 0x1

    .line 134
    .line 135
    goto :goto_4

    .line 136
    :cond_8
    invoke-static {v5}, Ljava/lang/Character;->isLowSurrogate(C)Z

    .line 137
    .line 138
    .line 139
    move-result p4

    .line 140
    if-nez p4, :cond_9

    .line 141
    .line 142
    add-int/lit8 v2, v2, 0x1

    .line 143
    .line 144
    move p4, v4

    .line 145
    goto :goto_4

    .line 146
    :cond_9
    :goto_5
    move p3, v3

    .line 147
    :cond_a
    :goto_6
    if-eq v1, v3, :cond_e

    .line 148
    .line 149
    if-ne p3, v3, :cond_c

    .line 150
    .line 151
    goto :goto_8

    .line 152
    :cond_b
    sub-int/2addr v1, p2

    .line 153
    invoke-static {v1, v0}, Ljava/lang/Math;->max(II)I

    .line 154
    .line 155
    .line 156
    move-result v1

    .line 157
    add-int/2addr v2, p3

    .line 158
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 159
    .line 160
    .line 161
    move-result p2

    .line 162
    invoke-static {v2, p2}, Ljava/lang/Math;->min(II)I

    .line 163
    .line 164
    .line 165
    move-result p3

    .line 166
    :cond_c
    const-class p2, Ll03;

    .line 167
    .line 168
    invoke-interface {p1, v1, p3, p2}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 169
    .line 170
    .line 171
    move-result-object p2

    .line 172
    check-cast p2, [Ll03;

    .line 173
    .line 174
    if-eqz p2, :cond_e

    .line 175
    .line 176
    array-length p4, p2

    .line 177
    if-lez p4, :cond_e

    .line 178
    .line 179
    array-length p4, p2

    .line 180
    move v2, v0

    .line 181
    :goto_7
    if-ge v2, p4, :cond_d

    .line 182
    .line 183
    aget-object v3, p2, v2

    .line 184
    .line 185
    invoke-interface {p1, v3}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 186
    .line 187
    .line 188
    move-result v5

    .line 189
    invoke-interface {p1, v3}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 190
    .line 191
    .line 192
    move-result v3

    .line 193
    invoke-static {v5, v1}, Ljava/lang/Math;->min(II)I

    .line 194
    .line 195
    .line 196
    move-result v1

    .line 197
    invoke-static {v3, p3}, Ljava/lang/Math;->max(II)I

    .line 198
    .line 199
    .line 200
    move-result p3

    .line 201
    add-int/lit8 v2, v2, 0x1

    .line 202
    .line 203
    goto :goto_7

    .line 204
    :cond_d
    invoke-static {v1, v0}, Ljava/lang/Math;->max(II)I

    .line 205
    .line 206
    .line 207
    move-result p2

    .line 208
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 209
    .line 210
    .line 211
    move-result p4

    .line 212
    invoke-static {p3, p4}, Ljava/lang/Math;->min(II)I

    .line 213
    .line 214
    .line 215
    move-result p3

    .line 216
    invoke-virtual {p0}, Landroid/view/inputmethod/InputConnectionWrapper;->beginBatchEdit()Z

    .line 217
    .line 218
    .line 219
    invoke-interface {p1, p2, p3}, Landroid/text/Editable;->delete(II)Landroid/text/Editable;

    .line 220
    .line 221
    .line 222
    invoke-virtual {p0}, Landroid/view/inputmethod/InputConnectionWrapper;->endBatchEdit()Z

    .line 223
    .line 224
    .line 225
    return v4

    .line 226
    :cond_e
    :goto_8
    return v0
.end method

.method public static declared-synchronized T(Landroid/content/Context;)Lag3;
    .locals 3

    .line 1
    const-class v0, Lag3;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    invoke-virtual {p0}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    monitor-enter v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 9
    :try_start_1
    sget-object v1, Lag3;->a0:Lag3;

    .line 10
    .line 11
    if-nez v1, :cond_0

    .line 12
    .line 13
    new-instance v1, Lag3;

    .line 14
    .line 15
    const/4 v2, 0x0

    .line 16
    invoke-direct {v1, p0, v2}, Lag3;-><init>(Landroid/content/Context;B)V

    .line 17
    .line 18
    .line 19
    sput-object v1, Lag3;->a0:Lag3;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 20
    .line 21
    :cond_0
    :try_start_2
    monitor-exit v0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 22
    monitor-exit v0

    .line 23
    return-object v1

    .line 24
    :goto_0
    :try_start_3
    monitor-exit v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 25
    :try_start_4
    throw p0

    .line 26
    :catchall_0
    move-exception p0

    .line 27
    goto :goto_0

    .line 28
    :goto_1
    monitor-exit v0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 29
    throw p0

    .line 30
    :catchall_1
    move-exception p0

    .line 31
    goto :goto_1
.end method


# virtual methods
.method public final A(Ljava/lang/Throwable;)V
    .locals 7

    .line 1
    iget-byte v0, p0, Lag3;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    packed-switch v0, :pswitch_data_0

    .line 5
    .line 6
    .line 7
    const-string v0, "Recorder"

    .line 8
    .line 9
    new-instance v2, Ljava/lang/StringBuilder;

    .line 10
    .line 11
    const-string v3, "VideoEncoder Setup error: "

    .line 12
    .line 13
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 17
    .line 18
    .line 19
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object v2

    .line 23
    invoke-static {v0, v2, p1}, Lzi3;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 24
    .line 25
    .line 26
    iget-object v0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 27
    .line 28
    check-cast v0, Lbc2;

    .line 29
    .line 30
    iget v2, v0, Lbc2;->e:I

    .line 31
    .line 32
    iget-byte v3, v0, Lbc2;->c:B

    .line 33
    .line 34
    if-ge v2, v3, :cond_0

    .line 35
    .line 36
    add-int/lit8 v2, v2, 0x1

    .line 37
    .line 38
    iput v2, v0, Lbc2;->e:I

    .line 39
    .line 40
    iget-object p1, p0, Lag3;->Y:Ljava/lang/Object;

    .line 41
    .line 42
    check-cast p1, Lqp1;

    .line 43
    .line 44
    new-instance v1, Lc62;

    .line 45
    .line 46
    const/16 v2, 0x14

    .line 47
    .line 48
    invoke-direct {v1, p0, p1, v2}, Lc62;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 49
    .line 50
    .line 51
    iget-object p0, v0, Lbc2;->g:Ldc2;

    .line 52
    .line 53
    iget-object p0, p0, Ldc2;->d:Lzj2;

    .line 54
    .line 55
    sget-short p1, Ldc2;->G0:S

    .line 56
    .line 57
    int-to-long v2, p1

    .line 58
    sget-object p1, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 59
    .line 60
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 61
    .line 62
    .line 63
    move-result-object v4

    .line 64
    new-instance v5, Lc62;

    .line 65
    .line 66
    const/16 v6, 0x12

    .line 67
    .line 68
    invoke-direct {v5, p0, v1, v6}, Lc62;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 69
    .line 70
    .line 71
    check-cast v4, Ly21;

    .line 72
    .line 73
    invoke-virtual {v4, v5, v2, v3, p1}, Ly21;->schedule(Ljava/lang/Runnable;JLjava/util/concurrent/TimeUnit;)Ljava/util/concurrent/ScheduledFuture;

    .line 74
    .line 75
    .line 76
    move-result-object p0

    .line 77
    iput-object p0, v0, Lbc2;->f:Ljava/util/concurrent/ScheduledFuture;

    .line 78
    .line 79
    goto :goto_1

    .line 80
    :cond_0
    iget-object p0, v0, Lbc2;->g:Ldc2;

    .line 81
    .line 82
    const-string v0, "Encountered encoder setup error while in unexpected state "

    .line 83
    .line 84
    iget-object v2, p0, Ldc2;->j:Ljava/lang/Object;

    .line 85
    .line 86
    monitor-enter v2

    .line 87
    :try_start_0
    iget-object v3, p0, Ldc2;->o:Lcc2;

    .line 88
    .line 89
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 90
    .line 91
    .line 92
    move-result v3

    .line 93
    packed-switch v3, :pswitch_data_1

    .line 94
    .line 95
    .line 96
    goto :goto_0

    .line 97
    :pswitch_0
    new-instance v1, Ljava/lang/AssertionError;

    .line 98
    .line 99
    new-instance v3, Ljava/lang/StringBuilder;

    .line 100
    .line 101
    invoke-direct {v3, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 102
    .line 103
    .line 104
    iget-object p0, p0, Ldc2;->o:Lcc2;

    .line 105
    .line 106
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 107
    .line 108
    .line 109
    const-string p0, ": "

    .line 110
    .line 111
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 112
    .line 113
    .line 114
    invoke-virtual {v3, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 115
    .line 116
    .line 117
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 118
    .line 119
    .line 120
    move-result-object p0

    .line 121
    invoke-direct {v1, p0}, Ljava/lang/AssertionError;-><init>(Ljava/lang/Object;)V

    .line 122
    .line 123
    .line 124
    throw v1

    .line 125
    :pswitch_1
    iget-object v0, p0, Ldc2;->s:Lhf;

    .line 126
    .line 127
    iput-object v1, p0, Ldc2;->s:Lhf;

    .line 128
    .line 129
    move-object v1, v0

    .line 130
    :pswitch_2
    const/4 v0, -0x1

    .line 131
    invoke-virtual {p0, v0}, Ldc2;->J(I)V

    .line 132
    .line 133
    .line 134
    sget-object v0, Lcc2;->e0:Lcc2;

    .line 135
    .line 136
    invoke-virtual {p0, v0}, Ldc2;->I(Lcc2;)V

    .line 137
    .line 138
    .line 139
    :goto_0
    monitor-exit v2
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 140
    if-eqz v1, :cond_1

    .line 141
    .line 142
    const/4 v0, 0x7

    .line 143
    invoke-virtual {p0, v1, v0, p1}, Ldc2;->m(Lhf;ILjava/lang/Throwable;)V

    .line 144
    .line 145
    .line 146
    :cond_1
    :goto_1
    return-void

    .line 147
    :goto_2
    :try_start_1
    monitor-exit v2
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 148
    throw p0

    .line 149
    :catchall_0
    move-exception p0

    .line 150
    goto :goto_2

    .line 151
    :pswitch_3
    iget-object p1, p0, Lag3;->Z:Ljava/lang/Object;

    .line 152
    .line 153
    check-cast p1, Lc52;

    .line 154
    .line 155
    iput-object v1, p1, Lc52;->e:Luz0;

    .line 156
    .line 157
    iget-object p1, p0, Lag3;->X:Ljava/lang/Object;

    .line 158
    .line 159
    check-cast p1, Ljava/util/ArrayList;

    .line 160
    .line 161
    invoke-virtual {p1}, Ljava/util/ArrayList;->isEmpty()Z

    .line 162
    .line 163
    .line 164
    move-result v0

    .line 165
    if-nez v0, :cond_3

    .line 166
    .line 167
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 168
    .line 169
    .line 170
    move-result v0

    .line 171
    const/4 v1, 0x0

    .line 172
    :goto_3
    if-ge v1, v0, :cond_2

    .line 173
    .line 174
    invoke-virtual {p1, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 175
    .line 176
    .line 177
    move-result-object v2

    .line 178
    add-int/lit8 v1, v1, 0x1

    .line 179
    .line 180
    check-cast v2, Lqq;

    .line 181
    .line 182
    iget-object v3, p0, Lag3;->Y:Ljava/lang/Object;

    .line 183
    .line 184
    check-cast v3, Lzs;

    .line 185
    .line 186
    check-cast v3, Ldt;

    .line 187
    .line 188
    invoke-interface {v3, v2}, Ldt;->G0(Lqq;)V

    .line 189
    .line 190
    .line 191
    goto :goto_3

    .line 192
    :cond_2
    invoke-virtual {p1}, Ljava/util/ArrayList;->clear()V

    .line 193
    .line 194
    .line 195
    :cond_3
    return-void

    .line 196
    nop

    .line 197
    :pswitch_data_0
    .packed-switch 0x19
        :pswitch_3
    .end packed-switch

    .line 198
    .line 199
    .line 200
    .line 201
    .line 202
    .line 203
    :pswitch_data_1
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_1
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
    .end packed-switch
.end method

.method public final B(Llk2;)Z
    .locals 10

    .line 1
    new-instance v0, Los;

    .line 2
    .line 3
    new-instance v1, Lpq;

    .line 4
    .line 5
    invoke-direct {v1}, Lpq;-><init>()V

    .line 6
    .line 7
    .line 8
    new-instance v2, Lm30;

    .line 9
    .line 10
    invoke-direct {v2}, Lm30;-><init>()V

    .line 11
    .line 12
    .line 13
    new-instance v3, Lou0;

    .line 14
    .line 15
    iget-object v4, p0, Lag3;->X:Ljava/lang/Object;

    .line 16
    .line 17
    move-object v7, v4

    .line 18
    check-cast v7, Lot;

    .line 19
    .line 20
    move-object v4, v7

    .line 21
    check-cast v4, Lio;

    .line 22
    .line 23
    iget-object v4, v4, Lio;->W:Ljava/lang/String;

    .line 24
    .line 25
    invoke-direct {v3, v4}, Lou0;-><init>(Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    iget-object v4, p0, Lag3;->Z:Ljava/lang/Object;

    .line 29
    .line 30
    check-cast v4, Lvu;

    .line 31
    .line 32
    new-instance v5, Ljd3;

    .line 33
    .line 34
    invoke-direct {v5}, Ljava/lang/Object;-><init>()V

    .line 35
    .line 36
    .line 37
    new-instance v6, Ljw2;

    .line 38
    .line 39
    invoke-virtual {v4}, Lvu;->a()Lf82;

    .line 40
    .line 41
    .line 42
    move-result-object v8

    .line 43
    invoke-direct {v6, v8}, Ljw2;-><init>(Lf82;)V

    .line 44
    .line 45
    .line 46
    const/4 v8, 0x0

    .line 47
    const/4 v9, 0x0

    .line 48
    invoke-direct/range {v0 .. v9}, Los;-><init>(Lpq;Lm30;Lou0;Lvu;Lhd3;Liw2;Lot;Luw;Lmj3;)V

    .line 49
    .line 50
    .line 51
    const/4 v3, 0x1

    .line 52
    sget-object v5, Lwk0;->W:Lwk0;

    .line 53
    .line 54
    const/4 v1, 0x0

    .line 55
    const/4 v4, 0x0

    .line 56
    move-object v2, p1

    .line 57
    invoke-virtual/range {v0 .. v5}, Los;->a(ILlk2;ZLp21;Ljava/util/Map;)Lx11;

    .line 58
    .line 59
    .line 60
    move-result-object p1

    .line 61
    new-instance v0, Lmn;

    .line 62
    .line 63
    const/16 v1, 0xc

    .line 64
    .line 65
    const/4 v2, 0x0

    .line 66
    invoke-direct {v0, p0, p1, v2, v1}, Lmn;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 67
    .line 68
    .line 69
    sget-object p0, Ltk0;->W:Ltk0;

    .line 70
    .line 71
    invoke-static {p0, v0}, Lvv3;->b(Lg70;Lkotlin/jvm/functions/Function2;)Ljava/lang/Object;

    .line 72
    .line 73
    .line 74
    move-result-object p0

    .line 75
    check-cast p0, Ljava/lang/Boolean;

    .line 76
    .line 77
    invoke-virtual {p0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 78
    .line 79
    .line 80
    move-result p0

    .line 81
    return p0
.end method

.method public final C(ILjava/lang/String;)V
    .locals 0

    .line 1
    invoke-static {p1}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    invoke-virtual {p0, p1, p2}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public final D(Ljava/lang/String;Z)V
    .locals 0

    .line 1
    invoke-static {p2}, Ljava/lang/String;->valueOf(Z)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p2

    .line 5
    invoke-virtual {p0, p2, p1}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public final E(Ljava/lang/Object;Ljava/lang/String;)V
    .locals 3

    .line 1
    new-instance v0, Lag3;

    .line 2
    .line 3
    const/16 v1, 0x16

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v0, v1, v2}, Lag3;-><init>(BZ)V

    .line 7
    .line 8
    .line 9
    iget-object v1, p0, Lag3;->Z:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast v1, Lag3;

    .line 12
    .line 13
    iput-object v0, v1, Lag3;->Z:Ljava/lang/Object;

    .line 14
    .line 15
    iput-object v0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 16
    .line 17
    iput-object p1, v0, Lag3;->Y:Ljava/lang/Object;

    .line 18
    .line 19
    iput-object p2, v0, Lag3;->X:Ljava/lang/Object;

    .line 20
    .line 21
    return-void
.end method

.method public final F(Lcs1;)V
    .locals 1

    .line 1
    instance-of v0, p1, Llt1;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    check-cast p1, Llt1;

    .line 6
    .line 7
    iput-object p1, p0, Lag3;->X:Ljava/lang/Object;

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    instance-of v0, p1, Ljt1;

    .line 11
    .line 12
    if-eqz v0, :cond_1

    .line 13
    .line 14
    return-void

    .line 15
    :cond_1
    instance-of v0, p1, Lmt1;

    .line 16
    .line 17
    if-eqz v0, :cond_2

    .line 18
    .line 19
    check-cast p1, Lmt1;

    .line 20
    .line 21
    iput-object p1, p0, Lag3;->Z:Ljava/lang/Object;

    .line 22
    .line 23
    return-void

    .line 24
    :cond_2
    instance-of v0, p1, Lmp1;

    .line 25
    .line 26
    if-eqz v0, :cond_3

    .line 27
    .line 28
    iget-object p0, p0, Lag3;->Y:Ljava/lang/Object;

    .line 29
    .line 30
    check-cast p0, Ljava/util/HashSet;

    .line 31
    .line 32
    check-cast p1, Lmp1;

    .line 33
    .line 34
    invoke-virtual {p0, p1}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 35
    .line 36
    .line 37
    return-void

    .line 38
    :cond_3
    const-string p0, "Unsupported metadata"

    .line 39
    .line 40
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 41
    .line 42
    .line 43
    return-void
.end method

.method public final G()Lyu;
    .locals 3

    .line 1
    iget-object v0, p0, Lag3;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljava/lang/String;

    .line 4
    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    iget-object v0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast v0, Ljava/lang/Integer;

    .line 10
    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    const/4 v0, 0x0

    .line 14
    goto :goto_0

    .line 15
    :cond_0
    const/4 v0, 0x1

    .line 16
    :goto_0
    const-string v1, "Cannot set both physical camera ID and lens category."

    .line 17
    .line 18
    invoke-static {v1, v0}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 19
    .line 20
    .line 21
    new-instance v0, Lyu;

    .line 22
    .line 23
    iget-object v1, p0, Lag3;->X:Ljava/lang/Object;

    .line 24
    .line 25
    check-cast v1, Ljava/util/LinkedHashSet;

    .line 26
    .line 27
    iget-object v2, p0, Lag3;->Y:Ljava/lang/Object;

    .line 28
    .line 29
    check-cast v2, Ljava/lang/String;

    .line 30
    .line 31
    iget-object p0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 32
    .line 33
    check-cast p0, Ljava/lang/Integer;

    .line 34
    .line 35
    invoke-direct {v0, v1, v2, p0}, Lyu;-><init>(Ljava/util/LinkedHashSet;Ljava/lang/String;Ljava/lang/Integer;)V

    .line 36
    .line 37
    .line 38
    return-object v0
.end method

.method public final H(Ltm2;)Lgr0;
    .locals 3

    .line 1
    iget-object p1, p0, Lag3;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p1, Lmm;

    .line 4
    .line 5
    iget-object v0, p1, Lmm;->e:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v0, Lfw1;

    .line 8
    .line 9
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 13
    .line 14
    .line 15
    move-result-wide v0

    .line 16
    iget-object v2, p0, Lag3;->X:Ljava/lang/Object;

    .line 17
    .line 18
    check-cast v2, Ljava/lang/String;

    .line 19
    .line 20
    invoke-virtual {p1, v2}, Lmm;->d(Ljava/lang/String;)Ljava/io/File;

    .line 21
    .line 22
    .line 23
    move-result-object v2

    .line 24
    :try_start_0
    iget-object p0, p0, Lag3;->Y:Ljava/lang/Object;

    .line 25
    .line 26
    check-cast p0, Ljava/io/File;

    .line 27
    .line 28
    invoke-static {p0, v2}, Lw04;->b(Ljava/io/File;Ljava/io/File;)V
    :try_end_0
    .catch Lcs0; {:try_start_0 .. :try_end_0} :catch_0

    .line 29
    .line 30
    .line 31
    invoke-virtual {v2}, Ljava/io/File;->exists()Z

    .line 32
    .line 33
    .line 34
    move-result p0

    .line 35
    if-eqz p0, :cond_0

    .line 36
    .line 37
    invoke-virtual {v2, v0, v1}, Ljava/io/File;->setLastModified(J)Z

    .line 38
    .line 39
    .line 40
    :cond_0
    new-instance p0, Lgr0;

    .line 41
    .line 42
    invoke-direct {p0, v2}, Lgr0;-><init>(Ljava/io/File;)V

    .line 43
    .line 44
    .line 45
    return-object p0

    .line 46
    :catch_0
    move-exception p0

    .line 47
    invoke-virtual {p0}, Ljava/lang/Throwable;->getCause()Ljava/lang/Throwable;

    .line 48
    .line 49
    .line 50
    iget-object p1, p1, Lmm;->d:Ljava/lang/Object;

    .line 51
    .line 52
    check-cast p1, Lew1;

    .line 53
    .line 54
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 55
    .line 56
    .line 57
    throw p0
.end method

.method public final J(Landroid/os/Bundle;)V
    .locals 6

    .line 1
    iget-object v0, p0, Lag3;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljava/util/HashSet;

    .line 4
    .line 5
    iget-object v1, p0, Lag3;->Z:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v1, Landroid/content/Context;

    .line 8
    .line 9
    const v2, 0x7f0f001c

    .line 10
    .line 11
    .line 12
    invoke-virtual {v1, v2}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    if-eqz p1, :cond_2

    .line 17
    .line 18
    :try_start_0
    new-instance v2, Ljava/util/HashSet;

    .line 19
    .line 20
    invoke-direct {v2}, Ljava/util/HashSet;-><init>()V

    .line 21
    .line 22
    .line 23
    invoke-virtual {p1}, Landroid/os/BaseBundle;->keySet()Ljava/util/Set;

    .line 24
    .line 25
    .line 26
    move-result-object v3

    .line 27
    invoke-interface {v3}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 28
    .line 29
    .line 30
    move-result-object v3

    .line 31
    :cond_0
    :goto_0
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 32
    .line 33
    .line 34
    move-result v4

    .line 35
    if-eqz v4, :cond_1

    .line 36
    .line 37
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 38
    .line 39
    .line 40
    move-result-object v4

    .line 41
    check-cast v4, Ljava/lang/String;

    .line 42
    .line 43
    const/4 v5, 0x0

    .line 44
    invoke-virtual {p1, v4, v5}, Landroid/os/BaseBundle;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 45
    .line 46
    .line 47
    move-result-object v5

    .line 48
    invoke-virtual {v1, v5}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 49
    .line 50
    .line 51
    move-result v5

    .line 52
    if-eqz v5, :cond_0

    .line 53
    .line 54
    invoke-static {v4}, Ljava/lang/Class;->forName(Ljava/lang/String;)Ljava/lang/Class;

    .line 55
    .line 56
    .line 57
    move-result-object v4

    .line 58
    const-class v5, Lse1;

    .line 59
    .line 60
    invoke-virtual {v5, v4}, Ljava/lang/Class;->isAssignableFrom(Ljava/lang/Class;)Z

    .line 61
    .line 62
    .line 63
    move-result v5

    .line 64
    if-eqz v5, :cond_0

    .line 65
    .line 66
    invoke-virtual {v0, v4}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 67
    .line 68
    .line 69
    goto :goto_0

    .line 70
    :cond_1
    invoke-virtual {v0}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 71
    .line 72
    .line 73
    move-result-object p1

    .line 74
    :goto_1
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 75
    .line 76
    .line 77
    move-result v0

    .line 78
    if-eqz v0, :cond_2

    .line 79
    .line 80
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 81
    .line 82
    .line 83
    move-result-object v0

    .line 84
    check-cast v0, Ljava/lang/Class;

    .line 85
    .line 86
    invoke-virtual {p0, v0, v2}, Lag3;->K(Ljava/lang/Class;Ljava/util/HashSet;)Ljava/lang/Object;
    :try_end_0
    .catch Ljava/lang/ClassNotFoundException; {:try_start_0 .. :try_end_0} :catch_0

    .line 87
    .line 88
    .line 89
    goto :goto_1

    .line 90
    :catch_0
    move-exception p0

    .line 91
    new-instance p1, Lqh;

    .line 92
    .line 93
    invoke-direct {p1, p0}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/Throwable;)V

    .line 94
    .line 95
    .line 96
    throw p1

    .line 97
    :cond_2
    return-void
.end method

.method public final K(Ljava/lang/Class;Ljava/util/HashSet;)Ljava/lang/Object;
    .locals 5

    .line 1
    iget-object v0, p0, Lag3;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljava/util/HashMap;

    .line 4
    .line 5
    const-string v1, "Cannot initialize "

    .line 6
    .line 7
    invoke-static {}, Lyy3;->f()Z

    .line 8
    .line 9
    .line 10
    move-result v2

    .line 11
    if-eqz v2, :cond_0

    .line 12
    .line 13
    :try_start_0
    invoke-virtual {p1}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    invoke-static {v2}, Lyy3;->g(Ljava/lang/String;)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object v2

    .line 21
    invoke-static {v2}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    :cond_0
    invoke-virtual {p2, p1}, Ljava/util/HashSet;->contains(Ljava/lang/Object;)Z

    .line 25
    .line 26
    .line 27
    move-result v2

    .line 28
    if-nez v2, :cond_4

    .line 29
    .line 30
    invoke-virtual {v0, p1}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 31
    .line 32
    .line 33
    move-result v1

    .line 34
    if-nez v1, :cond_3

    .line 35
    .line 36
    invoke-virtual {p2, p1}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 37
    .line 38
    .line 39
    const/4 v1, 0x0

    .line 40
    :try_start_1
    invoke-virtual {p1, v1}, Ljava/lang/Class;->getDeclaredConstructor([Ljava/lang/Class;)Ljava/lang/reflect/Constructor;

    .line 41
    .line 42
    .line 43
    move-result-object v2

    .line 44
    invoke-virtual {v2, v1}, Ljava/lang/reflect/Constructor;->newInstance([Ljava/lang/Object;)Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object v1

    .line 48
    check-cast v1, Lse1;

    .line 49
    .line 50
    invoke-interface {v1}, Lse1;->a()Ljava/util/List;

    .line 51
    .line 52
    .line 53
    move-result-object v2

    .line 54
    invoke-interface {v2}, Ljava/util/List;->isEmpty()Z

    .line 55
    .line 56
    .line 57
    move-result v3

    .line 58
    if-nez v3, :cond_2

    .line 59
    .line 60
    invoke-interface {v2}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 61
    .line 62
    .line 63
    move-result-object v2

    .line 64
    :cond_1
    :goto_0
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 65
    .line 66
    .line 67
    move-result v3

    .line 68
    if-eqz v3, :cond_2

    .line 69
    .line 70
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 71
    .line 72
    .line 73
    move-result-object v3

    .line 74
    check-cast v3, Ljava/lang/Class;

    .line 75
    .line 76
    invoke-virtual {v0, v3}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 77
    .line 78
    .line 79
    move-result v4

    .line 80
    if-nez v4, :cond_1

    .line 81
    .line 82
    invoke-virtual {p0, v3, p2}, Lag3;->K(Ljava/lang/Class;Ljava/util/HashSet;)Ljava/lang/Object;

    .line 83
    .line 84
    .line 85
    goto :goto_0

    .line 86
    :cond_2
    iget-object p0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 87
    .line 88
    check-cast p0, Landroid/content/Context;

    .line 89
    .line 90
    invoke-interface {v1, p0}, Lse1;->b(Landroid/content/Context;)Ljava/lang/Object;

    .line 91
    .line 92
    .line 93
    move-result-object p0

    .line 94
    invoke-virtual {p2, p1}, Ljava/util/HashSet;->remove(Ljava/lang/Object;)Z

    .line 95
    .line 96
    .line 97
    invoke-virtual {v0, p1, p0}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 98
    .line 99
    .line 100
    goto :goto_1

    .line 101
    :catchall_0
    move-exception p0

    .line 102
    :try_start_2
    new-instance p1, Lqh;

    .line 103
    .line 104
    invoke-direct {p1, p0}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/Throwable;)V

    .line 105
    .line 106
    .line 107
    throw p1

    .line 108
    :cond_3
    invoke-virtual {v0, p1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 109
    .line 110
    .line 111
    move-result-object p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 112
    :goto_1
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 113
    .line 114
    .line 115
    return-object p0

    .line 116
    :cond_4
    :try_start_3
    invoke-virtual {p1}, Ljava/lang/Class;->getName()Ljava/lang/String;

    .line 117
    .line 118
    .line 119
    move-result-object p0

    .line 120
    new-instance p1, Ljava/lang/StringBuilder;

    .line 121
    .line 122
    invoke-direct {p1, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 123
    .line 124
    .line 125
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 126
    .line 127
    .line 128
    const-string p0, ". Cycle detected."

    .line 129
    .line 130
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 131
    .line 132
    .line 133
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 134
    .line 135
    .line 136
    move-result-object p0

    .line 137
    new-instance p1, Ljava/lang/IllegalStateException;

    .line 138
    .line 139
    invoke-direct {p1, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 140
    .line 141
    .line 142
    throw p1
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 143
    :catchall_1
    move-exception p0

    .line 144
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 145
    .line 146
    .line 147
    throw p0
.end method

.method public final N(Lv43;)I
    .locals 13

    .line 1
    iget-object p0, p0, Lag3;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Ljava/util/ArrayList;

    .line 4
    .line 5
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    const/4 v1, 0x0

    .line 10
    move v2, v1

    .line 11
    move v3, v2

    .line 12
    :goto_0
    if-ge v3, v0, :cond_8

    .line 13
    .line 14
    invoke-virtual {p0, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object v4

    .line 18
    add-int/lit8 v3, v3, 0x1

    .line 19
    .line 20
    check-cast v4, Lys1;

    .line 21
    .line 22
    iget v5, v4, Lys1;->d:I

    .line 23
    .line 24
    iget-object v6, v4, Lys1;->a:Ldt1;

    .line 25
    .line 26
    invoke-virtual {v6, p1}, Ldt1;->a(Lv43;)I

    .line 27
    .line 28
    .line 29
    move-result v7

    .line 30
    add-int/lit8 v8, v7, 0x4

    .line 31
    .line 32
    invoke-virtual {v6}, Ljava/lang/Enum;->ordinal()I

    .line 33
    .line 34
    .line 35
    move-result v6

    .line 36
    const/4 v9, 0x1

    .line 37
    const/4 v10, 0x2

    .line 38
    const/4 v11, 0x4

    .line 39
    if-eq v6, v9, :cond_4

    .line 40
    .line 41
    const/4 v12, 0x6

    .line 42
    if-eq v6, v10, :cond_2

    .line 43
    .line 44
    if-eq v6, v11, :cond_1

    .line 45
    .line 46
    const/4 v4, 0x5

    .line 47
    if-eq v6, v4, :cond_0

    .line 48
    .line 49
    if-ne v6, v12, :cond_7

    .line 50
    .line 51
    mul-int/lit8 v5, v5, 0xd

    .line 52
    .line 53
    add-int/2addr v8, v5

    .line 54
    goto :goto_2

    .line 55
    :cond_0
    add-int/lit8 v8, v7, 0xc

    .line 56
    .line 57
    goto :goto_2

    .line 58
    :cond_1
    invoke-virtual {v4}, Lys1;->a()I

    .line 59
    .line 60
    .line 61
    move-result v4

    .line 62
    shl-int/lit8 v4, v4, 0x3

    .line 63
    .line 64
    add-int/2addr v8, v4

    .line 65
    goto :goto_2

    .line 66
    :cond_2
    div-int/lit8 v4, v5, 0x2

    .line 67
    .line 68
    mul-int/lit8 v4, v4, 0xb

    .line 69
    .line 70
    add-int/2addr v4, v8

    .line 71
    rem-int/lit8 v5, v5, 0x2

    .line 72
    .line 73
    if-eq v5, v9, :cond_3

    .line 74
    .line 75
    move v12, v1

    .line 76
    :cond_3
    add-int v8, v4, v12

    .line 77
    .line 78
    goto :goto_2

    .line 79
    :cond_4
    div-int/lit8 v4, v5, 0x3

    .line 80
    .line 81
    mul-int/lit8 v4, v4, 0xa

    .line 82
    .line 83
    add-int/2addr v4, v8

    .line 84
    rem-int/lit8 v5, v5, 0x3

    .line 85
    .line 86
    if-eq v5, v9, :cond_6

    .line 87
    .line 88
    if-ne v5, v10, :cond_5

    .line 89
    .line 90
    const/4 v11, 0x7

    .line 91
    goto :goto_1

    .line 92
    :cond_5
    move v11, v1

    .line 93
    :cond_6
    :goto_1
    add-int v8, v4, v11

    .line 94
    .line 95
    :cond_7
    :goto_2
    add-int/2addr v2, v8

    .line 96
    goto :goto_0

    .line 97
    :cond_8
    return v2
.end method

.method public final P(Ljava/lang/CharSequence;IILk03;)Z
    .locals 6

    .line 1
    iget v0, p4, Lk03;->c:I

    .line 2
    .line 3
    and-int/lit8 v0, v0, 0x3

    .line 4
    .line 5
    const/4 v1, 0x2

    .line 6
    const/4 v2, 0x0

    .line 7
    const/4 v3, 0x1

    .line 8
    if-nez v0, :cond_4

    .line 9
    .line 10
    iget-object p0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 11
    .line 12
    check-cast p0, Lvb0;

    .line 13
    .line 14
    invoke-virtual {p4}, Lk03;->b()Lhs1;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    const/16 v4, 0x8

    .line 19
    .line 20
    invoke-virtual {v0, v4}, Lwo1;->b(I)I

    .line 21
    .line 22
    .line 23
    move-result v4

    .line 24
    if-eqz v4, :cond_0

    .line 25
    .line 26
    iget-object v5, v0, Lwo1;->Z:Ljava/lang/Object;

    .line 27
    .line 28
    check-cast v5, Ljava/nio/ByteBuffer;

    .line 29
    .line 30
    iget v0, v0, Lwo1;->W:I

    .line 31
    .line 32
    add-int/2addr v4, v0

    .line 33
    invoke-virtual {v5, v4}, Ljava/nio/ByteBuffer;->getShort(I)S

    .line 34
    .line 35
    .line 36
    :cond_0
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 37
    .line 38
    .line 39
    sget-object v0, Lvb0;->b:Ljava/lang/ThreadLocal;

    .line 40
    .line 41
    invoke-virtual {v0}, Ljava/lang/ThreadLocal;->get()Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    move-result-object v4

    .line 45
    if-nez v4, :cond_1

    .line 46
    .line 47
    new-instance v4, Ljava/lang/StringBuilder;

    .line 48
    .line 49
    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    .line 50
    .line 51
    .line 52
    invoke-virtual {v0, v4}, Ljava/lang/ThreadLocal;->set(Ljava/lang/Object;)V

    .line 53
    .line 54
    .line 55
    :cond_1
    invoke-virtual {v0}, Ljava/lang/ThreadLocal;->get()Ljava/lang/Object;

    .line 56
    .line 57
    .line 58
    move-result-object v0

    .line 59
    check-cast v0, Ljava/lang/StringBuilder;

    .line 60
    .line 61
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->setLength(I)V

    .line 62
    .line 63
    .line 64
    :goto_0
    if-ge p2, p3, :cond_2

    .line 65
    .line 66
    invoke-interface {p1, p2}, Ljava/lang/CharSequence;->charAt(I)C

    .line 67
    .line 68
    .line 69
    move-result v4

    .line 70
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 71
    .line 72
    .line 73
    add-int/lit8 p2, p2, 0x1

    .line 74
    .line 75
    goto :goto_0

    .line 76
    :cond_2
    iget-object p0, p0, Lvb0;->a:Landroid/text/TextPaint;

    .line 77
    .line 78
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 79
    .line 80
    .line 81
    move-result-object p1

    .line 82
    invoke-virtual {p0, p1}, Landroid/graphics/Paint;->hasGlyph(Ljava/lang/String;)Z

    .line 83
    .line 84
    .line 85
    move-result p0

    .line 86
    iget p1, p4, Lk03;->c:I

    .line 87
    .line 88
    and-int/lit8 p1, p1, 0x4

    .line 89
    .line 90
    if-eqz p0, :cond_3

    .line 91
    .line 92
    or-int/2addr p1, v1

    .line 93
    goto :goto_1

    .line 94
    :cond_3
    or-int/2addr p1, v3

    .line 95
    :goto_1
    iput p1, p4, Lk03;->c:I

    .line 96
    .line 97
    :cond_4
    iget p0, p4, Lk03;->c:I

    .line 98
    .line 99
    and-int/lit8 p0, p0, 0x3

    .line 100
    .line 101
    if-ne p0, v1, :cond_5

    .line 102
    .line 103
    return v3

    .line 104
    :cond_5
    return v2
.end method

.method public final Q(Ljava/lang/CharSequence;IIIZLkk0;)Ljava/lang/Object;
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    move/from16 v2, p3

    .line 6
    .line 7
    move/from16 v3, p4

    .line 8
    .line 9
    move-object/from16 v4, p6

    .line 10
    .line 11
    new-instance v5, Llk0;

    .line 12
    .line 13
    iget-object v6, v0, Lag3;->Y:Ljava/lang/Object;

    .line 14
    .line 15
    check-cast v6, Lpe;

    .line 16
    .line 17
    iget-object v6, v6, Lpe;->Y:Ljava/lang/Object;

    .line 18
    .line 19
    check-cast v6, Ljs1;

    .line 20
    .line 21
    invoke-direct {v5, v6}, Llk0;-><init>(Ljs1;)V

    .line 22
    .line 23
    .line 24
    invoke-static/range {p1 .. p2}, Ljava/lang/Character;->codePointAt(Ljava/lang/CharSequence;I)I

    .line 25
    .line 26
    .line 27
    move-result v6

    .line 28
    const/4 v7, 0x0

    .line 29
    const/4 v8, 0x1

    .line 30
    move v9, v6

    .line 31
    move v10, v7

    .line 32
    move v11, v8

    .line 33
    move/from16 v6, p2

    .line 34
    .line 35
    :cond_0
    :goto_0
    move v7, v6

    .line 36
    :cond_1
    :goto_1
    const/4 v12, 0x2

    .line 37
    if-ge v6, v2, :cond_e

    .line 38
    .line 39
    if-ge v10, v3, :cond_e

    .line 40
    .line 41
    if-eqz v11, :cond_e

    .line 42
    .line 43
    iget-object v13, v5, Llk0;->c:Ljs1;

    .line 44
    .line 45
    iget-object v13, v13, Ljs1;->a:Landroid/util/SparseArray;

    .line 46
    .line 47
    invoke-virtual {v13, v9}, Landroid/util/SparseArray;->get(I)Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    move-result-object v13

    .line 51
    check-cast v13, Ljs1;

    .line 52
    .line 53
    iget-byte v14, v5, Llk0;->a:B

    .line 54
    .line 55
    const/4 v15, 0x3

    .line 56
    if-eq v14, v12, :cond_4

    .line 57
    .line 58
    if-nez v13, :cond_2

    .line 59
    .line 60
    invoke-virtual {v5}, Llk0;->a()V

    .line 61
    .line 62
    .line 63
    :goto_2
    move v13, v8

    .line 64
    goto :goto_5

    .line 65
    :cond_2
    iput-byte v12, v5, Llk0;->a:B

    .line 66
    .line 67
    iput-object v13, v5, Llk0;->c:Ljs1;

    .line 68
    .line 69
    iput v8, v5, Llk0;->f:I

    .line 70
    .line 71
    :cond_3
    :goto_3
    move v13, v12

    .line 72
    goto :goto_5

    .line 73
    :cond_4
    if-eqz v13, :cond_5

    .line 74
    .line 75
    iput-object v13, v5, Llk0;->c:Ljs1;

    .line 76
    .line 77
    iget v13, v5, Llk0;->f:I

    .line 78
    .line 79
    add-int/2addr v13, v8

    .line 80
    iput v13, v5, Llk0;->f:I

    .line 81
    .line 82
    goto :goto_3

    .line 83
    :cond_5
    const v13, 0xfe0e

    .line 84
    .line 85
    .line 86
    if-ne v9, v13, :cond_6

    .line 87
    .line 88
    invoke-virtual {v5}, Llk0;->a()V

    .line 89
    .line 90
    .line 91
    goto :goto_2

    .line 92
    :cond_6
    const v13, 0xfe0f

    .line 93
    .line 94
    .line 95
    if-eq v9, v13, :cond_3

    .line 96
    .line 97
    iget-object v13, v5, Llk0;->c:Ljs1;

    .line 98
    .line 99
    iget-object v14, v13, Ljs1;->b:Lk03;

    .line 100
    .line 101
    if-eqz v14, :cond_9

    .line 102
    .line 103
    iget v14, v5, Llk0;->f:I

    .line 104
    .line 105
    if-ne v14, v8, :cond_8

    .line 106
    .line 107
    invoke-virtual {v5}, Llk0;->b()Z

    .line 108
    .line 109
    .line 110
    move-result v13

    .line 111
    if-eqz v13, :cond_7

    .line 112
    .line 113
    iget-object v13, v5, Llk0;->c:Ljs1;

    .line 114
    .line 115
    iput-object v13, v5, Llk0;->d:Ljs1;

    .line 116
    .line 117
    invoke-virtual {v5}, Llk0;->a()V

    .line 118
    .line 119
    .line 120
    :goto_4
    move v13, v15

    .line 121
    goto :goto_5

    .line 122
    :cond_7
    invoke-virtual {v5}, Llk0;->a()V

    .line 123
    .line 124
    .line 125
    goto :goto_2

    .line 126
    :cond_8
    iput-object v13, v5, Llk0;->d:Ljs1;

    .line 127
    .line 128
    invoke-virtual {v5}, Llk0;->a()V

    .line 129
    .line 130
    .line 131
    goto :goto_4

    .line 132
    :cond_9
    invoke-virtual {v5}, Llk0;->a()V

    .line 133
    .line 134
    .line 135
    goto :goto_2

    .line 136
    :goto_5
    iput v9, v5, Llk0;->e:I

    .line 137
    .line 138
    if-eq v13, v8, :cond_d

    .line 139
    .line 140
    if-eq v13, v12, :cond_b

    .line 141
    .line 142
    if-ne v13, v15, :cond_1

    .line 143
    .line 144
    if-nez p5, :cond_a

    .line 145
    .line 146
    iget-object v12, v5, Llk0;->d:Ljs1;

    .line 147
    .line 148
    iget-object v12, v12, Ljs1;->b:Lk03;

    .line 149
    .line 150
    invoke-virtual {v0, v1, v7, v6, v12}, Lag3;->P(Ljava/lang/CharSequence;IILk03;)Z

    .line 151
    .line 152
    .line 153
    move-result v12

    .line 154
    if-nez v12, :cond_0

    .line 155
    .line 156
    :cond_a
    iget-object v11, v5, Llk0;->d:Ljs1;

    .line 157
    .line 158
    iget-object v11, v11, Ljs1;->b:Lk03;

    .line 159
    .line 160
    invoke-interface {v4, v1, v7, v6, v11}, Lkk0;->m(Ljava/lang/CharSequence;IILk03;)Z

    .line 161
    .line 162
    .line 163
    move-result v11

    .line 164
    add-int/lit8 v10, v10, 0x1

    .line 165
    .line 166
    goto/16 :goto_0

    .line 167
    .line 168
    :cond_b
    invoke-static {v9}, Ljava/lang/Character;->charCount(I)I

    .line 169
    .line 170
    .line 171
    move-result v12

    .line 172
    add-int/2addr v12, v6

    .line 173
    if-ge v12, v2, :cond_c

    .line 174
    .line 175
    invoke-static {v1, v12}, Ljava/lang/Character;->codePointAt(Ljava/lang/CharSequence;I)I

    .line 176
    .line 177
    .line 178
    move-result v6

    .line 179
    move v9, v6

    .line 180
    :cond_c
    move v6, v12

    .line 181
    goto/16 :goto_1

    .line 182
    .line 183
    :cond_d
    invoke-static {v1, v7}, Ljava/lang/Character;->codePointAt(Ljava/lang/CharSequence;I)I

    .line 184
    .line 185
    .line 186
    move-result v6

    .line 187
    invoke-static {v6}, Ljava/lang/Character;->charCount(I)I

    .line 188
    .line 189
    .line 190
    move-result v6

    .line 191
    add-int/2addr v6, v7

    .line 192
    if-ge v6, v2, :cond_0

    .line 193
    .line 194
    invoke-static {v1, v6}, Ljava/lang/Character;->codePointAt(Ljava/lang/CharSequence;I)I

    .line 195
    .line 196
    .line 197
    move-result v7

    .line 198
    move v9, v7

    .line 199
    goto/16 :goto_0

    .line 200
    .line 201
    :cond_e
    iget-byte v2, v5, Llk0;->a:B

    .line 202
    .line 203
    if-ne v2, v12, :cond_11

    .line 204
    .line 205
    iget-object v2, v5, Llk0;->c:Ljs1;

    .line 206
    .line 207
    iget-object v2, v2, Ljs1;->b:Lk03;

    .line 208
    .line 209
    if-eqz v2, :cond_11

    .line 210
    .line 211
    iget v2, v5, Llk0;->f:I

    .line 212
    .line 213
    if-gt v2, v8, :cond_f

    .line 214
    .line 215
    invoke-virtual {v5}, Llk0;->b()Z

    .line 216
    .line 217
    .line 218
    move-result v2

    .line 219
    if-eqz v2, :cond_11

    .line 220
    .line 221
    :cond_f
    if-ge v10, v3, :cond_11

    .line 222
    .line 223
    if-eqz v11, :cond_11

    .line 224
    .line 225
    if-nez p5, :cond_10

    .line 226
    .line 227
    iget-object v2, v5, Llk0;->c:Ljs1;

    .line 228
    .line 229
    iget-object v2, v2, Ljs1;->b:Lk03;

    .line 230
    .line 231
    invoke-virtual {v0, v1, v7, v6, v2}, Lag3;->P(Ljava/lang/CharSequence;IILk03;)Z

    .line 232
    .line 233
    .line 234
    move-result v0

    .line 235
    if-nez v0, :cond_11

    .line 236
    .line 237
    :cond_10
    iget-object v0, v5, Llk0;->c:Ljs1;

    .line 238
    .line 239
    iget-object v0, v0, Ljs1;->b:Lk03;

    .line 240
    .line 241
    invoke-interface {v4, v1, v7, v6, v0}, Lkk0;->m(Ljava/lang/CharSequence;IILk03;)Z

    .line 242
    .line 243
    .line 244
    :cond_11
    invoke-interface {v4}, Lkk0;->getResult()Ljava/lang/Object;

    .line 245
    .line 246
    .line 247
    move-result-object v0

    .line 248
    return-object v0
.end method

.method public final R(Lzf;IZ)V
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    move/from16 v2, p2

    .line 6
    .line 7
    iget-object v3, v0, Lag3;->Z:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast v3, Llf;

    .line 10
    .line 11
    new-instance v4, Landroid/content/ComponentName;

    .line 12
    .line 13
    iget-object v5, v0, Lag3;->X:Ljava/lang/Object;

    .line 14
    .line 15
    check-cast v5, Landroid/content/Context;

    .line 16
    .line 17
    const-class v6, Lcom/google/android/datatransport/runtime/scheduling/jobscheduling/JobInfoSchedulerService;

    .line 18
    .line 19
    invoke-direct {v4, v5, v6}, Landroid/content/ComponentName;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 20
    .line 21
    .line 22
    const-string v6, "jobscheduler"

    .line 23
    .line 24
    invoke-virtual {v5, v6}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v6

    .line 28
    check-cast v6, Landroid/app/job/JobScheduler;

    .line 29
    .line 30
    new-instance v7, Ljava/util/zip/Adler32;

    .line 31
    .line 32
    invoke-direct {v7}, Ljava/util/zip/Adler32;-><init>()V

    .line 33
    .line 34
    .line 35
    invoke-virtual {v5}, Landroid/content/Context;->getPackageName()Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object v5

    .line 39
    const-string v8, "UTF-8"

    .line 40
    .line 41
    invoke-static {v8}, Ljava/nio/charset/Charset;->forName(Ljava/lang/String;)Ljava/nio/charset/Charset;

    .line 42
    .line 43
    .line 44
    move-result-object v9

    .line 45
    invoke-virtual {v5, v9}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 46
    .line 47
    .line 48
    move-result-object v5

    .line 49
    invoke-virtual {v7, v5}, Ljava/util/zip/Adler32;->update([B)V

    .line 50
    .line 51
    .line 52
    iget-object v5, v1, Lzf;->a:Ljava/lang/String;

    .line 53
    .line 54
    invoke-static {v8}, Ljava/nio/charset/Charset;->forName(Ljava/lang/String;)Ljava/nio/charset/Charset;

    .line 55
    .line 56
    .line 57
    move-result-object v8

    .line 58
    invoke-virtual {v5, v8}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 59
    .line 60
    .line 61
    move-result-object v8

    .line 62
    invoke-virtual {v7, v8}, Ljava/util/zip/Adler32;->update([B)V

    .line 63
    .line 64
    .line 65
    const/4 v8, 0x4

    .line 66
    invoke-static {v8}, Ljava/nio/ByteBuffer;->allocate(I)Ljava/nio/ByteBuffer;

    .line 67
    .line 68
    .line 69
    move-result-object v8

    .line 70
    iget-object v9, v1, Lzf;->c:Lq52;

    .line 71
    .line 72
    invoke-static {v9}, Ls52;->a(Lq52;)I

    .line 73
    .line 74
    .line 75
    move-result v10

    .line 76
    invoke-virtual {v8, v10}, Ljava/nio/ByteBuffer;->putInt(I)Ljava/nio/ByteBuffer;

    .line 77
    .line 78
    .line 79
    move-result-object v8

    .line 80
    invoke-virtual {v8}, Ljava/nio/ByteBuffer;->array()[B

    .line 81
    .line 82
    .line 83
    move-result-object v8

    .line 84
    invoke-virtual {v7, v8}, Ljava/util/zip/Adler32;->update([B)V

    .line 85
    .line 86
    .line 87
    iget-object v8, v1, Lzf;->b:[B

    .line 88
    .line 89
    if-eqz v8, :cond_0

    .line 90
    .line 91
    invoke-virtual {v7, v8}, Ljava/util/zip/Adler32;->update([B)V

    .line 92
    .line 93
    .line 94
    :cond_0
    invoke-virtual {v7}, Ljava/util/zip/Adler32;->getValue()J

    .line 95
    .line 96
    .line 97
    move-result-wide v10

    .line 98
    long-to-int v7, v10

    .line 99
    const-string v10, "attemptNumber"

    .line 100
    .line 101
    if-nez p3, :cond_2

    .line 102
    .line 103
    invoke-virtual {v6}, Landroid/app/job/JobScheduler;->getAllPendingJobs()Ljava/util/List;

    .line 104
    .line 105
    .line 106
    move-result-object v11

    .line 107
    invoke-interface {v11}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 108
    .line 109
    .line 110
    move-result-object v11

    .line 111
    :cond_1
    invoke-interface {v11}, Ljava/util/Iterator;->hasNext()Z

    .line 112
    .line 113
    .line 114
    move-result v12

    .line 115
    if-eqz v12, :cond_2

    .line 116
    .line 117
    invoke-interface {v11}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 118
    .line 119
    .line 120
    move-result-object v12

    .line 121
    check-cast v12, Landroid/app/job/JobInfo;

    .line 122
    .line 123
    invoke-virtual {v12}, Landroid/app/job/JobInfo;->getExtras()Landroid/os/PersistableBundle;

    .line 124
    .line 125
    .line 126
    move-result-object v13

    .line 127
    invoke-virtual {v13, v10}, Landroid/os/BaseBundle;->getInt(Ljava/lang/String;)I

    .line 128
    .line 129
    .line 130
    move-result v13

    .line 131
    invoke-virtual {v12}, Landroid/app/job/JobInfo;->getId()I

    .line 132
    .line 133
    .line 134
    move-result v12

    .line 135
    if-ne v12, v7, :cond_1

    .line 136
    .line 137
    if-lt v13, v2, :cond_2

    .line 138
    .line 139
    const-string v0, "Upload for context %s is already scheduled. Returning..."

    .line 140
    .line 141
    const-string v2, "JobInfoScheduler"

    .line 142
    .line 143
    invoke-static {v2, v0, v1}, Laj3;->a(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Object;)V

    .line 144
    .line 145
    .line 146
    return-void

    .line 147
    :cond_2
    iget-object v0, v0, Lag3;->Y:Ljava/lang/Object;

    .line 148
    .line 149
    check-cast v0, Lah2;

    .line 150
    .line 151
    invoke-virtual {v0}, Lah2;->d()Landroid/database/sqlite/SQLiteDatabase;

    .line 152
    .line 153
    .line 154
    move-result-object v0

    .line 155
    invoke-static {v9}, Ls52;->a(Lq52;)I

    .line 156
    .line 157
    .line 158
    move-result v11

    .line 159
    invoke-static {v11}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 160
    .line 161
    .line 162
    move-result-object v11

    .line 163
    filled-new-array {v5, v11}, [Ljava/lang/String;

    .line 164
    .line 165
    .line 166
    move-result-object v11

    .line 167
    const-string v12, "SELECT next_request_ms FROM transport_contexts WHERE backend_name = ? and priority = ?"

    .line 168
    .line 169
    invoke-virtual {v0, v12, v11}, Landroid/database/sqlite/SQLiteDatabase;->rawQuery(Ljava/lang/String;[Ljava/lang/String;)Landroid/database/Cursor;

    .line 170
    .line 171
    .line 172
    move-result-object v11

    .line 173
    :try_start_0
    invoke-interface {v11}, Landroid/database/Cursor;->moveToNext()Z

    .line 174
    .line 175
    .line 176
    move-result v0

    .line 177
    const/4 v12, 0x0

    .line 178
    if-eqz v0, :cond_3

    .line 179
    .line 180
    invoke-interface {v11, v12}, Landroid/database/Cursor;->getLong(I)J

    .line 181
    .line 182
    .line 183
    move-result-wide v13

    .line 184
    invoke-static {v13, v14}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 185
    .line 186
    .line 187
    move-result-object v0

    .line 188
    goto :goto_0

    .line 189
    :cond_3
    const-wide/16 v13, 0x0

    .line 190
    .line 191
    invoke-static {v13, v14}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 192
    .line 193
    .line 194
    move-result-object v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 195
    :goto_0
    invoke-interface {v11}, Landroid/database/Cursor;->close()V

    .line 196
    .line 197
    .line 198
    invoke-virtual {v0}, Ljava/lang/Long;->longValue()J

    .line 199
    .line 200
    .line 201
    move-result-wide v13

    .line 202
    new-instance v11, Landroid/app/job/JobInfo$Builder;

    .line 203
    .line 204
    invoke-direct {v11, v7, v4}, Landroid/app/job/JobInfo$Builder;-><init>(ILandroid/content/ComponentName;)V

    .line 205
    .line 206
    .line 207
    move-object v4, v6

    .line 208
    move v15, v7

    .line 209
    invoke-virtual {v3, v9, v13, v14, v2}, Llf;->a(Lq52;JI)J

    .line 210
    .line 211
    .line 212
    move-result-wide v6

    .line 213
    invoke-virtual {v11, v6, v7}, Landroid/app/job/JobInfo$Builder;->setMinimumLatency(J)Landroid/app/job/JobInfo$Builder;

    .line 214
    .line 215
    .line 216
    iget-object v6, v3, Llf;->b:Ljava/util/HashMap;

    .line 217
    .line 218
    invoke-virtual {v6, v9}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 219
    .line 220
    .line 221
    move-result-object v6

    .line 222
    check-cast v6, Lmf;

    .line 223
    .line 224
    iget-object v6, v6, Lmf;->c:Ljava/util/Set;

    .line 225
    .line 226
    sget-object v7, Lgi2;->W:Lgi2;

    .line 227
    .line 228
    invoke-interface {v6, v7}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 229
    .line 230
    .line 231
    move-result v7

    .line 232
    const/4 v12, 0x1

    .line 233
    if-eqz v7, :cond_4

    .line 234
    .line 235
    const/4 v7, 0x2

    .line 236
    invoke-virtual {v11, v7}, Landroid/app/job/JobInfo$Builder;->setRequiredNetworkType(I)Landroid/app/job/JobInfo$Builder;

    .line 237
    .line 238
    .line 239
    goto :goto_1

    .line 240
    :cond_4
    invoke-virtual {v11, v12}, Landroid/app/job/JobInfo$Builder;->setRequiredNetworkType(I)Landroid/app/job/JobInfo$Builder;

    .line 241
    .line 242
    .line 243
    :goto_1
    sget-object v7, Lgi2;->Y:Lgi2;

    .line 244
    .line 245
    invoke-interface {v6, v7}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 246
    .line 247
    .line 248
    move-result v7

    .line 249
    if-eqz v7, :cond_5

    .line 250
    .line 251
    invoke-virtual {v11, v12}, Landroid/app/job/JobInfo$Builder;->setRequiresCharging(Z)Landroid/app/job/JobInfo$Builder;

    .line 252
    .line 253
    .line 254
    :cond_5
    sget-object v7, Lgi2;->X:Lgi2;

    .line 255
    .line 256
    invoke-interface {v6, v7}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 257
    .line 258
    .line 259
    move-result v6

    .line 260
    if-eqz v6, :cond_6

    .line 261
    .line 262
    invoke-virtual {v11, v12}, Landroid/app/job/JobInfo$Builder;->setRequiresDeviceIdle(Z)Landroid/app/job/JobInfo$Builder;

    .line 263
    .line 264
    .line 265
    :cond_6
    new-instance v6, Landroid/os/PersistableBundle;

    .line 266
    .line 267
    invoke-direct {v6}, Landroid/os/PersistableBundle;-><init>()V

    .line 268
    .line 269
    .line 270
    invoke-virtual {v6, v10, v2}, Landroid/os/BaseBundle;->putInt(Ljava/lang/String;I)V

    .line 271
    .line 272
    .line 273
    const-string v7, "backendName"

    .line 274
    .line 275
    invoke-virtual {v6, v7, v5}, Landroid/os/BaseBundle;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 276
    .line 277
    .line 278
    const-string v5, "priority"

    .line 279
    .line 280
    invoke-static {v9}, Ls52;->a(Lq52;)I

    .line 281
    .line 282
    .line 283
    move-result v7

    .line 284
    invoke-virtual {v6, v5, v7}, Landroid/os/BaseBundle;->putInt(Ljava/lang/String;I)V

    .line 285
    .line 286
    .line 287
    if-eqz v8, :cond_7

    .line 288
    .line 289
    const-string v5, "extras"

    .line 290
    .line 291
    const/4 v7, 0x0

    .line 292
    invoke-static {v8, v7}, Landroid/util/Base64;->encodeToString([BI)Ljava/lang/String;

    .line 293
    .line 294
    .line 295
    move-result-object v7

    .line 296
    invoke-virtual {v6, v5, v7}, Landroid/os/BaseBundle;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 297
    .line 298
    .line 299
    :cond_7
    invoke-virtual {v11, v6}, Landroid/app/job/JobInfo$Builder;->setExtras(Landroid/os/PersistableBundle;)Landroid/app/job/JobInfo$Builder;

    .line 300
    .line 301
    .line 302
    invoke-static {v15}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 303
    .line 304
    .line 305
    move-result-object v5

    .line 306
    invoke-virtual {v3, v9, v13, v14, v2}, Llf;->a(Lq52;JI)J

    .line 307
    .line 308
    .line 309
    move-result-wide v6

    .line 310
    invoke-static {v6, v7}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 311
    .line 312
    .line 313
    move-result-object v3

    .line 314
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 315
    .line 316
    .line 317
    move-result-object v2

    .line 318
    filled-new-array {v1, v5, v3, v0, v2}, [Ljava/lang/Object;

    .line 319
    .line 320
    .line 321
    move-result-object v0

    .line 322
    const-string v1, "TransportRuntime.JobInfoScheduler"

    .line 323
    .line 324
    const-string v2, "Scheduling upload for context %s with jobId=%d in %dms(Backend next call timestamp %d). Attempt %d"

    .line 325
    .line 326
    invoke-static {v2, v0}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 327
    .line 328
    .line 329
    move-result-object v0

    .line 330
    invoke-static {v1, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 331
    .line 332
    .line 333
    invoke-virtual {v11}, Landroid/app/job/JobInfo$Builder;->build()Landroid/app/job/JobInfo;

    .line 334
    .line 335
    .line 336
    move-result-object v0

    .line 337
    invoke-virtual {v4, v0}, Landroid/app/job/JobScheduler;->schedule(Landroid/app/job/JobInfo;)I

    .line 338
    .line 339
    .line 340
    return-void

    .line 341
    :catchall_0
    move-exception v0

    .line 342
    invoke-interface {v11}, Landroid/database/Cursor;->close()V

    .line 343
    .line 344
    .line 345
    throw v0
.end method

.method public final S(Lql;Ltm2;)V
    .locals 4

    .line 1
    iget-object p2, p0, Lag3;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p2, Ljava/io/File;

    .line 4
    .line 5
    :try_start_0
    new-instance v0, Ljava/io/FileOutputStream;

    .line 6
    .line 7
    invoke-direct {v0, p2}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;)V
    :try_end_0
    .catch Ljava/io/FileNotFoundException; {:try_start_0 .. :try_end_0} :catch_0

    .line 8
    .line 9
    .line 10
    :try_start_1
    new-instance p0, Lx70;

    .line 11
    .line 12
    invoke-direct {p0, v0}, Ljava/io/FilterOutputStream;-><init>(Ljava/io/OutputStream;)V

    .line 13
    .line 14
    .line 15
    const-wide/16 v1, 0x0

    .line 16
    .line 17
    iput-wide v1, p0, Lx70;->W:J

    .line 18
    .line 19
    iget-object v1, p1, Lql;->X:Ljava/lang/Object;

    .line 20
    .line 21
    check-cast v1, Ldl0;

    .line 22
    .line 23
    iget-object p1, p1, Lql;->Y:Ljava/lang/Object;

    .line 24
    .line 25
    check-cast p1, Lrl;

    .line 26
    .line 27
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v1}, Ldl0;->o()Ljava/io/InputStream;

    .line 31
    .line 32
    .line 33
    move-result-object v1

    .line 34
    if-eqz v1, :cond_1

    .line 35
    .line 36
    iget-object p1, p1, Lrl;->c:Lp32;

    .line 37
    .line 38
    invoke-virtual {p1, v1, p0}, Lp32;->a(Ljava/io/InputStream;Ljava/io/OutputStream;)V

    .line 39
    .line 40
    .line 41
    invoke-virtual {p0}, Ljava/io/OutputStream;->flush()V

    .line 42
    .line 43
    .line 44
    iget-wide p0, p0, Lx70;->W:J
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 45
    .line 46
    invoke-virtual {v0}, Ljava/io/FileOutputStream;->close()V

    .line 47
    .line 48
    .line 49
    invoke-virtual {p2}, Ljava/io/File;->length()J

    .line 50
    .line 51
    .line 52
    move-result-wide v0

    .line 53
    cmp-long v0, v0, p0

    .line 54
    .line 55
    if-nez v0, :cond_0

    .line 56
    .line 57
    return-void

    .line 58
    :cond_0
    new-instance v0, Ll20;

    .line 59
    .line 60
    invoke-virtual {p2}, Ljava/io/File;->length()J

    .line 61
    .line 62
    .line 63
    move-result-wide v1

    .line 64
    new-instance p2, Ljava/lang/StringBuilder;

    .line 65
    .line 66
    const-string v3, "File was not written completely. Expected: "

    .line 67
    .line 68
    invoke-direct {p2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    invoke-virtual {p2, p0, p1}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 72
    .line 73
    .line 74
    const-string p0, ", found: "

    .line 75
    .line 76
    invoke-virtual {p2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 77
    .line 78
    .line 79
    invoke-virtual {p2, v1, v2}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 80
    .line 81
    .line 82
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 83
    .line 84
    .line 85
    move-result-object p0

    .line 86
    invoke-direct {v0, p0}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 87
    .line 88
    .line 89
    throw v0

    .line 90
    :cond_1
    :try_start_2
    const-string p0, "Required value was null."

    .line 91
    .line 92
    new-instance p1, Ljava/lang/IllegalStateException;

    .line 93
    .line 94
    invoke-direct {p1, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 95
    .line 96
    .line 97
    throw p1
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 98
    :catchall_0
    move-exception p0

    .line 99
    invoke-virtual {v0}, Ljava/io/FileOutputStream;->close()V

    .line 100
    .line 101
    .line 102
    throw p0

    .line 103
    :catch_0
    move-exception p1

    .line 104
    iget-object p0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 105
    .line 106
    check-cast p0, Lmm;

    .line 107
    .line 108
    iget-object p0, p0, Lmm;->d:Ljava/lang/Object;

    .line 109
    .line 110
    check-cast p0, Lew1;

    .line 111
    .line 112
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 113
    .line 114
    .line 115
    throw p1
.end method

.method public final declared-synchronized U()V
    .locals 2

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-object v0, p0, Lag3;->X:Ljava/lang/Object;

    .line 3
    .line 4
    check-cast v0, Lep2;

    .line 5
    .line 6
    iget-object v1, v0, Lep2;->a:Ljava/util/concurrent/locks/ReentrantLock;

    .line 7
    .line 8
    invoke-virtual {v1}, Ljava/util/concurrent/locks/ReentrantLock;->lock()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 9
    .line 10
    .line 11
    :try_start_1
    iget-object v0, v0, Lep2;->b:Landroid/content/SharedPreferences;

    .line 12
    .line 13
    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    invoke-interface {v0}, Landroid/content/SharedPreferences$Editor;->clear()Landroid/content/SharedPreferences$Editor;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    invoke-interface {v0}, Landroid/content/SharedPreferences$Editor;->apply()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 22
    .line 23
    .line 24
    :try_start_2
    invoke-virtual {v1}, Ljava/util/concurrent/locks/ReentrantLock;->unlock()V

    .line 25
    .line 26
    .line 27
    const/4 v0, 0x0

    .line 28
    iput-object v0, p0, Lag3;->Y:Ljava/lang/Object;

    .line 29
    .line 30
    iput-object v0, p0, Lag3;->Z:Ljava/lang/Object;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 31
    .line 32
    monitor-exit p0

    .line 33
    return-void

    .line 34
    :catchall_0
    move-exception v0

    .line 35
    :try_start_3
    invoke-virtual {v1}, Ljava/util/concurrent/locks/ReentrantLock;->unlock()V

    .line 36
    .line 37
    .line 38
    throw v0

    .line 39
    :goto_0
    monitor-exit p0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 40
    throw v0

    .line 41
    :catchall_1
    move-exception v0

    .line 42
    goto :goto_0
.end method

.method public final a()I
    .locals 0

    .line 1
    iget-object p0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Landroid/media/ImageReader;

    .line 4
    .line 5
    invoke-virtual {p0}, Landroid/media/ImageReader;->getHeight()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0
.end method

.method public final apply(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 21

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-byte v1, v0, Lag3;->W:B

    .line 4
    .line 5
    const-string v2, "bytes"

    .line 6
    .line 7
    const/4 v3, 0x0

    .line 8
    const/4 v4, 0x1

    .line 9
    const/4 v5, 0x0

    .line 10
    packed-switch v1, :pswitch_data_0

    .line 11
    .line 12
    .line 13
    iget-object v1, v0, Lag3;->X:Ljava/lang/Object;

    .line 14
    .line 15
    check-cast v1, Lah2;

    .line 16
    .line 17
    iget-object v6, v0, Lag3;->Y:Ljava/lang/Object;

    .line 18
    .line 19
    check-cast v6, Lzf;

    .line 20
    .line 21
    iget-object v0, v0, Lag3;->Z:Ljava/lang/Object;

    .line 22
    .line 23
    check-cast v0, Lle;

    .line 24
    .line 25
    iget-object v7, v0, Lle;->c:Lfl0;

    .line 26
    .line 27
    move-object/from16 v8, p1

    .line 28
    .line 29
    check-cast v8, Landroid/database/sqlite/SQLiteDatabase;

    .line 30
    .line 31
    sget-object v9, Lah2;->a0:Lkm0;

    .line 32
    .line 33
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 34
    .line 35
    .line 36
    move-result-object v9

    .line 37
    invoke-virtual {v1}, Lah2;->d()Landroid/database/sqlite/SQLiteDatabase;

    .line 38
    .line 39
    .line 40
    move-result-object v10

    .line 41
    const-string v11, "PRAGMA page_count"

    .line 42
    .line 43
    invoke-virtual {v10, v11}, Landroid/database/sqlite/SQLiteDatabase;->compileStatement(Ljava/lang/String;)Landroid/database/sqlite/SQLiteStatement;

    .line 44
    .line 45
    .line 46
    move-result-object v10

    .line 47
    invoke-virtual {v10}, Landroid/database/sqlite/SQLiteStatement;->simpleQueryForLong()J

    .line 48
    .line 49
    .line 50
    move-result-wide v10

    .line 51
    invoke-virtual {v1}, Lah2;->d()Landroid/database/sqlite/SQLiteDatabase;

    .line 52
    .line 53
    .line 54
    move-result-object v12

    .line 55
    const-string v13, "PRAGMA page_size"

    .line 56
    .line 57
    invoke-virtual {v12, v13}, Landroid/database/sqlite/SQLiteDatabase;->compileStatement(Ljava/lang/String;)Landroid/database/sqlite/SQLiteStatement;

    .line 58
    .line 59
    .line 60
    move-result-object v12

    .line 61
    invoke-virtual {v12}, Landroid/database/sqlite/SQLiteStatement;->simpleQueryForLong()J

    .line 62
    .line 63
    .line 64
    move-result-wide v12

    .line 65
    mul-long/2addr v12, v10

    .line 66
    iget-object v1, v1, Lah2;->Z:Lme;

    .line 67
    .line 68
    iget-wide v10, v1, Lme;->a:J

    .line 69
    .line 70
    cmp-long v10, v12, v10

    .line 71
    .line 72
    if-ltz v10, :cond_0

    .line 73
    .line 74
    const-wide/16 v0, -0x1

    .line 75
    .line 76
    invoke-static {v0, v1}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 77
    .line 78
    .line 79
    move-result-object v0

    .line 80
    goto/16 :goto_5

    .line 81
    .line 82
    :cond_0
    invoke-static {v8, v6}, Lah2;->e(Landroid/database/sqlite/SQLiteDatabase;Lzf;)Ljava/lang/Long;

    .line 83
    .line 84
    .line 85
    move-result-object v10

    .line 86
    if-eqz v10, :cond_1

    .line 87
    .line 88
    invoke-virtual {v10}, Ljava/lang/Long;->longValue()J

    .line 89
    .line 90
    .line 91
    move-result-wide v10

    .line 92
    goto :goto_0

    .line 93
    :cond_1
    new-instance v10, Landroid/content/ContentValues;

    .line 94
    .line 95
    invoke-direct {v10}, Landroid/content/ContentValues;-><init>()V

    .line 96
    .line 97
    .line 98
    const-string v11, "backend_name"

    .line 99
    .line 100
    iget-object v12, v6, Lzf;->a:Ljava/lang/String;

    .line 101
    .line 102
    invoke-virtual {v10, v11, v12}, Landroid/content/ContentValues;->put(Ljava/lang/String;Ljava/lang/String;)V

    .line 103
    .line 104
    .line 105
    iget-object v11, v6, Lzf;->c:Lq52;

    .line 106
    .line 107
    invoke-static {v11}, Ls52;->a(Lq52;)I

    .line 108
    .line 109
    .line 110
    move-result v11

    .line 111
    invoke-static {v11}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 112
    .line 113
    .line 114
    move-result-object v11

    .line 115
    const-string v12, "priority"

    .line 116
    .line 117
    invoke-virtual {v10, v12, v11}, Landroid/content/ContentValues;->put(Ljava/lang/String;Ljava/lang/Integer;)V

    .line 118
    .line 119
    .line 120
    const-string v11, "next_request_ms"

    .line 121
    .line 122
    invoke-virtual {v10, v11, v9}, Landroid/content/ContentValues;->put(Ljava/lang/String;Ljava/lang/Integer;)V

    .line 123
    .line 124
    .line 125
    iget-object v6, v6, Lzf;->b:[B

    .line 126
    .line 127
    if-eqz v6, :cond_2

    .line 128
    .line 129
    const-string v11, "extras"

    .line 130
    .line 131
    invoke-static {v6, v3}, Landroid/util/Base64;->encodeToString([BI)Ljava/lang/String;

    .line 132
    .line 133
    .line 134
    move-result-object v6

    .line 135
    invoke-virtual {v10, v11, v6}, Landroid/content/ContentValues;->put(Ljava/lang/String;Ljava/lang/String;)V

    .line 136
    .line 137
    .line 138
    :cond_2
    const-string v6, "transport_contexts"

    .line 139
    .line 140
    invoke-virtual {v8, v6, v5, v10}, Landroid/database/sqlite/SQLiteDatabase;->insert(Ljava/lang/String;Ljava/lang/String;Landroid/content/ContentValues;)J

    .line 141
    .line 142
    .line 143
    move-result-wide v10

    .line 144
    :goto_0
    iget v1, v1, Lme;->e:I

    .line 145
    .line 146
    iget-object v6, v7, Lfl0;->b:[B

    .line 147
    .line 148
    array-length v12, v6

    .line 149
    if-gt v12, v1, :cond_3

    .line 150
    .line 151
    move v12, v4

    .line 152
    goto :goto_1

    .line 153
    :cond_3
    move v12, v3

    .line 154
    :goto_1
    new-instance v13, Landroid/content/ContentValues;

    .line 155
    .line 156
    invoke-direct {v13}, Landroid/content/ContentValues;-><init>()V

    .line 157
    .line 158
    .line 159
    const-string v14, "context_id"

    .line 160
    .line 161
    invoke-static {v10, v11}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 162
    .line 163
    .line 164
    move-result-object v10

    .line 165
    invoke-virtual {v13, v14, v10}, Landroid/content/ContentValues;->put(Ljava/lang/String;Ljava/lang/Long;)V

    .line 166
    .line 167
    .line 168
    const-string v10, "transport_name"

    .line 169
    .line 170
    iget-object v11, v0, Lle;->a:Ljava/lang/String;

    .line 171
    .line 172
    invoke-virtual {v13, v10, v11}, Landroid/content/ContentValues;->put(Ljava/lang/String;Ljava/lang/String;)V

    .line 173
    .line 174
    .line 175
    iget-wide v10, v0, Lle;->d:J

    .line 176
    .line 177
    invoke-static {v10, v11}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 178
    .line 179
    .line 180
    move-result-object v10

    .line 181
    const-string v11, "timestamp_ms"

    .line 182
    .line 183
    invoke-virtual {v13, v11, v10}, Landroid/content/ContentValues;->put(Ljava/lang/String;Ljava/lang/Long;)V

    .line 184
    .line 185
    .line 186
    iget-wide v10, v0, Lle;->e:J

    .line 187
    .line 188
    invoke-static {v10, v11}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 189
    .line 190
    .line 191
    move-result-object v10

    .line 192
    const-string v11, "uptime_ms"

    .line 193
    .line 194
    invoke-virtual {v13, v11, v10}, Landroid/content/ContentValues;->put(Ljava/lang/String;Ljava/lang/Long;)V

    .line 195
    .line 196
    .line 197
    iget-object v7, v7, Lfl0;->a:Lkm0;

    .line 198
    .line 199
    iget-object v7, v7, Lkm0;->a:Ljava/lang/String;

    .line 200
    .line 201
    const-string v10, "payload_encoding"

    .line 202
    .line 203
    invoke-virtual {v13, v10, v7}, Landroid/content/ContentValues;->put(Ljava/lang/String;Ljava/lang/String;)V

    .line 204
    .line 205
    .line 206
    const-string v7, "code"

    .line 207
    .line 208
    iget-object v10, v0, Lle;->b:Ljava/lang/Integer;

    .line 209
    .line 210
    invoke-virtual {v13, v7, v10}, Landroid/content/ContentValues;->put(Ljava/lang/String;Ljava/lang/Integer;)V

    .line 211
    .line 212
    .line 213
    const-string v7, "num_attempts"

    .line 214
    .line 215
    invoke-virtual {v13, v7, v9}, Landroid/content/ContentValues;->put(Ljava/lang/String;Ljava/lang/Integer;)V

    .line 216
    .line 217
    .line 218
    const-string v7, "inline"

    .line 219
    .line 220
    invoke-static {v12}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 221
    .line 222
    .line 223
    move-result-object v9

    .line 224
    invoke-virtual {v13, v7, v9}, Landroid/content/ContentValues;->put(Ljava/lang/String;Ljava/lang/Boolean;)V

    .line 225
    .line 226
    .line 227
    if-eqz v12, :cond_4

    .line 228
    .line 229
    move-object v3, v6

    .line 230
    goto :goto_2

    .line 231
    :cond_4
    new-array v3, v3, [B

    .line 232
    .line 233
    :goto_2
    const-string v7, "payload"

    .line 234
    .line 235
    invoke-virtual {v13, v7, v3}, Landroid/content/ContentValues;->put(Ljava/lang/String;[B)V

    .line 236
    .line 237
    .line 238
    const-string v3, "events"

    .line 239
    .line 240
    invoke-virtual {v8, v3, v5, v13}, Landroid/database/sqlite/SQLiteDatabase;->insert(Ljava/lang/String;Ljava/lang/String;Landroid/content/ContentValues;)J

    .line 241
    .line 242
    .line 243
    move-result-wide v9

    .line 244
    const-string v3, "event_id"

    .line 245
    .line 246
    if-nez v12, :cond_5

    .line 247
    .line 248
    array-length v7, v6

    .line 249
    int-to-double v11, v7

    .line 250
    int-to-double v13, v1

    .line 251
    div-double/2addr v11, v13

    .line 252
    invoke-static {v11, v12}, Ljava/lang/Math;->ceil(D)D

    .line 253
    .line 254
    .line 255
    move-result-wide v11

    .line 256
    double-to-int v7, v11

    .line 257
    :goto_3
    if-gt v4, v7, :cond_5

    .line 258
    .line 259
    add-int/lit8 v11, v4, -0x1

    .line 260
    .line 261
    mul-int/2addr v11, v1

    .line 262
    mul-int v12, v4, v1

    .line 263
    .line 264
    array-length v13, v6

    .line 265
    invoke-static {v12, v13}, Ljava/lang/Math;->min(II)I

    .line 266
    .line 267
    .line 268
    move-result v12

    .line 269
    invoke-static {v6, v11, v12}, Ljava/util/Arrays;->copyOfRange([BII)[B

    .line 270
    .line 271
    .line 272
    move-result-object v11

    .line 273
    new-instance v12, Landroid/content/ContentValues;

    .line 274
    .line 275
    invoke-direct {v12}, Landroid/content/ContentValues;-><init>()V

    .line 276
    .line 277
    .line 278
    invoke-static {v9, v10}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 279
    .line 280
    .line 281
    move-result-object v13

    .line 282
    invoke-virtual {v12, v3, v13}, Landroid/content/ContentValues;->put(Ljava/lang/String;Ljava/lang/Long;)V

    .line 283
    .line 284
    .line 285
    const-string v13, "sequence_num"

    .line 286
    .line 287
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 288
    .line 289
    .line 290
    move-result-object v14

    .line 291
    invoke-virtual {v12, v13, v14}, Landroid/content/ContentValues;->put(Ljava/lang/String;Ljava/lang/Integer;)V

    .line 292
    .line 293
    .line 294
    invoke-virtual {v12, v2, v11}, Landroid/content/ContentValues;->put(Ljava/lang/String;[B)V

    .line 295
    .line 296
    .line 297
    const-string v11, "event_payloads"

    .line 298
    .line 299
    invoke-virtual {v8, v11, v5, v12}, Landroid/database/sqlite/SQLiteDatabase;->insert(Ljava/lang/String;Ljava/lang/String;Landroid/content/ContentValues;)J

    .line 300
    .line 301
    .line 302
    add-int/lit8 v4, v4, 0x1

    .line 303
    .line 304
    goto :goto_3

    .line 305
    :cond_5
    iget-object v0, v0, Lle;->f:Ljava/util/HashMap;

    .line 306
    .line 307
    invoke-static {v0}, Ljava/util/Collections;->unmodifiableMap(Ljava/util/Map;)Ljava/util/Map;

    .line 308
    .line 309
    .line 310
    move-result-object v0

    .line 311
    invoke-interface {v0}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 312
    .line 313
    .line 314
    move-result-object v0

    .line 315
    invoke-interface {v0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 316
    .line 317
    .line 318
    move-result-object v0

    .line 319
    :goto_4
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 320
    .line 321
    .line 322
    move-result v1

    .line 323
    if-eqz v1, :cond_6

    .line 324
    .line 325
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 326
    .line 327
    .line 328
    move-result-object v1

    .line 329
    check-cast v1, Ljava/util/Map$Entry;

    .line 330
    .line 331
    new-instance v2, Landroid/content/ContentValues;

    .line 332
    .line 333
    invoke-direct {v2}, Landroid/content/ContentValues;-><init>()V

    .line 334
    .line 335
    .line 336
    invoke-static {v9, v10}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 337
    .line 338
    .line 339
    move-result-object v4

    .line 340
    invoke-virtual {v2, v3, v4}, Landroid/content/ContentValues;->put(Ljava/lang/String;Ljava/lang/Long;)V

    .line 341
    .line 342
    .line 343
    invoke-interface {v1}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 344
    .line 345
    .line 346
    move-result-object v4

    .line 347
    check-cast v4, Ljava/lang/String;

    .line 348
    .line 349
    const-string v6, "name"

    .line 350
    .line 351
    invoke-virtual {v2, v6, v4}, Landroid/content/ContentValues;->put(Ljava/lang/String;Ljava/lang/String;)V

    .line 352
    .line 353
    .line 354
    invoke-interface {v1}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 355
    .line 356
    .line 357
    move-result-object v1

    .line 358
    check-cast v1, Ljava/lang/String;

    .line 359
    .line 360
    const-string v4, "value"

    .line 361
    .line 362
    invoke-virtual {v2, v4, v1}, Landroid/content/ContentValues;->put(Ljava/lang/String;Ljava/lang/String;)V

    .line 363
    .line 364
    .line 365
    const-string v1, "event_metadata"

    .line 366
    .line 367
    invoke-virtual {v8, v1, v5, v2}, Landroid/database/sqlite/SQLiteDatabase;->insert(Ljava/lang/String;Ljava/lang/String;Landroid/content/ContentValues;)J

    .line 368
    .line 369
    .line 370
    goto :goto_4

    .line 371
    :cond_6
    invoke-static {v9, v10}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 372
    .line 373
    .line 374
    move-result-object v0

    .line 375
    :goto_5
    return-object v0

    .line 376
    :pswitch_0
    iget-object v1, v0, Lag3;->X:Ljava/lang/Object;

    .line 377
    .line 378
    check-cast v1, Lah2;

    .line 379
    .line 380
    iget-object v6, v0, Lag3;->Y:Ljava/lang/Object;

    .line 381
    .line 382
    check-cast v6, Ljava/util/ArrayList;

    .line 383
    .line 384
    iget-object v0, v0, Lag3;->Z:Ljava/lang/Object;

    .line 385
    .line 386
    check-cast v0, Lzf;

    .line 387
    .line 388
    move-object/from16 v7, p1

    .line 389
    .line 390
    check-cast v7, Landroid/database/Cursor;

    .line 391
    .line 392
    sget-object v8, Lah2;->a0:Lkm0;

    .line 393
    .line 394
    :goto_6
    invoke-interface {v7}, Landroid/database/Cursor;->moveToNext()Z

    .line 395
    .line 396
    .line 397
    move-result v8

    .line 398
    if-eqz v8, :cond_f

    .line 399
    .line 400
    invoke-interface {v7, v3}, Landroid/database/Cursor;->getLong(I)J

    .line 401
    .line 402
    .line 403
    move-result-wide v8

    .line 404
    const/4 v10, 0x7

    .line 405
    invoke-interface {v7, v10}, Landroid/database/Cursor;->getInt(I)I

    .line 406
    .line 407
    .line 408
    move-result v10

    .line 409
    if-eqz v10, :cond_7

    .line 410
    .line 411
    move v10, v4

    .line 412
    goto :goto_7

    .line 413
    :cond_7
    move v10, v3

    .line 414
    :goto_7
    new-instance v11, Ll8;

    .line 415
    .line 416
    invoke-direct {v11}, Ljava/lang/Object;-><init>()V

    .line 417
    .line 418
    .line 419
    new-instance v12, Ljava/util/HashMap;

    .line 420
    .line 421
    invoke-direct {v12}, Ljava/util/HashMap;-><init>()V

    .line 422
    .line 423
    .line 424
    iput-object v12, v11, Ll8;->b0:Ljava/lang/Object;

    .line 425
    .line 426
    invoke-interface {v7, v4}, Landroid/database/Cursor;->getString(I)Ljava/lang/String;

    .line 427
    .line 428
    .line 429
    move-result-object v12

    .line 430
    if-eqz v12, :cond_e

    .line 431
    .line 432
    iput-object v12, v11, Ll8;->W:Ljava/lang/Object;

    .line 433
    .line 434
    const/4 v12, 0x2

    .line 435
    invoke-interface {v7, v12}, Landroid/database/Cursor;->getLong(I)J

    .line 436
    .line 437
    .line 438
    move-result-wide v12

    .line 439
    invoke-static {v12, v13}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 440
    .line 441
    .line 442
    move-result-object v12

    .line 443
    iput-object v12, v11, Ll8;->Z:Ljava/lang/Object;

    .line 444
    .line 445
    const/4 v12, 0x3

    .line 446
    invoke-interface {v7, v12}, Landroid/database/Cursor;->getLong(I)J

    .line 447
    .line 448
    .line 449
    move-result-wide v12

    .line 450
    invoke-static {v12, v13}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 451
    .line 452
    .line 453
    move-result-object v12

    .line 454
    iput-object v12, v11, Ll8;->a0:Ljava/lang/Object;

    .line 455
    .line 456
    const/4 v12, 0x4

    .line 457
    if-eqz v10, :cond_9

    .line 458
    .line 459
    new-instance v10, Lfl0;

    .line 460
    .line 461
    invoke-interface {v7, v12}, Landroid/database/Cursor;->getString(I)Ljava/lang/String;

    .line 462
    .line 463
    .line 464
    move-result-object v12

    .line 465
    if-nez v12, :cond_8

    .line 466
    .line 467
    sget-object v12, Lah2;->a0:Lkm0;

    .line 468
    .line 469
    goto :goto_8

    .line 470
    :cond_8
    new-instance v13, Lkm0;

    .line 471
    .line 472
    invoke-direct {v13, v12}, Lkm0;-><init>(Ljava/lang/String;)V

    .line 473
    .line 474
    .line 475
    move-object v12, v13

    .line 476
    :goto_8
    const/4 v13, 0x5

    .line 477
    invoke-interface {v7, v13}, Landroid/database/Cursor;->getBlob(I)[B

    .line 478
    .line 479
    .line 480
    move-result-object v13

    .line 481
    invoke-direct {v10, v12, v13}, Lfl0;-><init>(Lkm0;[B)V

    .line 482
    .line 483
    .line 484
    iput-object v10, v11, Ll8;->Y:Ljava/lang/Object;

    .line 485
    .line 486
    move-object/from16 v19, v1

    .line 487
    .line 488
    move-object/from16 v20, v2

    .line 489
    .line 490
    move v2, v3

    .line 491
    move-object/from16 v17, v5

    .line 492
    .line 493
    goto/16 :goto_c

    .line 494
    .line 495
    :cond_9
    new-instance v10, Lfl0;

    .line 496
    .line 497
    invoke-interface {v7, v12}, Landroid/database/Cursor;->getString(I)Ljava/lang/String;

    .line 498
    .line 499
    .line 500
    move-result-object v12

    .line 501
    if-nez v12, :cond_a

    .line 502
    .line 503
    sget-object v12, Lah2;->a0:Lkm0;

    .line 504
    .line 505
    goto :goto_9

    .line 506
    :cond_a
    new-instance v13, Lkm0;

    .line 507
    .line 508
    invoke-direct {v13, v12}, Lkm0;-><init>(Ljava/lang/String;)V

    .line 509
    .line 510
    .line 511
    move-object v12, v13

    .line 512
    :goto_9
    invoke-virtual {v1}, Lah2;->d()Landroid/database/sqlite/SQLiteDatabase;

    .line 513
    .line 514
    .line 515
    move-result-object v13

    .line 516
    filled-new-array {v2}, [Ljava/lang/String;

    .line 517
    .line 518
    .line 519
    move-result-object v15

    .line 520
    invoke-static {v8, v9}, Ljava/lang/String;->valueOf(J)Ljava/lang/String;

    .line 521
    .line 522
    .line 523
    move-result-object v14

    .line 524
    filled-new-array {v14}, [Ljava/lang/String;

    .line 525
    .line 526
    .line 527
    move-result-object v17

    .line 528
    const/16 v19, 0x0

    .line 529
    .line 530
    const-string v20, "sequence_num"

    .line 531
    .line 532
    const-string v14, "event_payloads"

    .line 533
    .line 534
    const-string v16, "event_id = ?"

    .line 535
    .line 536
    const/16 v18, 0x0

    .line 537
    .line 538
    invoke-virtual/range {v13 .. v20}, Landroid/database/sqlite/SQLiteDatabase;->query(Ljava/lang/String;[Ljava/lang/String;Ljava/lang/String;[Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Landroid/database/Cursor;

    .line 539
    .line 540
    .line 541
    move-result-object v13

    .line 542
    :try_start_0
    sget-object v14, Lah2;->a0:Lkm0;

    .line 543
    .line 544
    new-instance v14, Ljava/util/ArrayList;

    .line 545
    .line 546
    invoke-direct {v14}, Ljava/util/ArrayList;-><init>()V

    .line 547
    .line 548
    .line 549
    move v15, v3

    .line 550
    :goto_a
    invoke-interface {v13}, Landroid/database/Cursor;->moveToNext()Z

    .line 551
    .line 552
    .line 553
    move-result v16

    .line 554
    if-eqz v16, :cond_b

    .line 555
    .line 556
    invoke-interface {v13, v3}, Landroid/database/Cursor;->getBlob(I)[B

    .line 557
    .line 558
    .line 559
    move-result-object v4

    .line 560
    invoke-virtual {v14, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 561
    .line 562
    .line 563
    array-length v4, v4

    .line 564
    add-int/2addr v15, v4

    .line 565
    goto :goto_a

    .line 566
    :cond_b
    new-array v4, v15, [B

    .line 567
    .line 568
    move v15, v3

    .line 569
    move-object/from16 v17, v5

    .line 570
    .line 571
    move v5, v15

    .line 572
    :goto_b
    invoke-virtual {v14}, Ljava/util/ArrayList;->size()I

    .line 573
    .line 574
    .line 575
    move-result v3

    .line 576
    if-ge v15, v3, :cond_c

    .line 577
    .line 578
    invoke-virtual {v14, v15}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 579
    .line 580
    .line 581
    move-result-object v3

    .line 582
    check-cast v3, [B

    .line 583
    .line 584
    move-object/from16 v19, v1

    .line 585
    .line 586
    array-length v1, v3

    .line 587
    move-object/from16 v20, v2

    .line 588
    .line 589
    const/4 v2, 0x0

    .line 590
    invoke-static {v3, v2, v4, v5, v1}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 591
    .line 592
    .line 593
    array-length v1, v3
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 594
    add-int/2addr v5, v1

    .line 595
    add-int/lit8 v15, v15, 0x1

    .line 596
    .line 597
    move-object/from16 v1, v19

    .line 598
    .line 599
    move-object/from16 v2, v20

    .line 600
    .line 601
    goto :goto_b

    .line 602
    :cond_c
    move-object/from16 v19, v1

    .line 603
    .line 604
    move-object/from16 v20, v2

    .line 605
    .line 606
    const/4 v2, 0x0

    .line 607
    invoke-interface {v13}, Landroid/database/Cursor;->close()V

    .line 608
    .line 609
    .line 610
    invoke-direct {v10, v12, v4}, Lfl0;-><init>(Lkm0;[B)V

    .line 611
    .line 612
    .line 613
    iput-object v10, v11, Ll8;->Y:Ljava/lang/Object;

    .line 614
    .line 615
    :goto_c
    const/4 v1, 0x6

    .line 616
    invoke-interface {v7, v1}, Landroid/database/Cursor;->isNull(I)Z

    .line 617
    .line 618
    .line 619
    move-result v3

    .line 620
    if-nez v3, :cond_d

    .line 621
    .line 622
    invoke-interface {v7, v1}, Landroid/database/Cursor;->getInt(I)I

    .line 623
    .line 624
    .line 625
    move-result v1

    .line 626
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 627
    .line 628
    .line 629
    move-result-object v1

    .line 630
    iput-object v1, v11, Ll8;->X:Ljava/lang/Object;

    .line 631
    .line 632
    :cond_d
    invoke-virtual {v11}, Ll8;->c()Lle;

    .line 633
    .line 634
    .line 635
    move-result-object v1

    .line 636
    new-instance v3, Lcf;

    .line 637
    .line 638
    invoke-direct {v3, v8, v9, v0, v1}, Lcf;-><init>(JLzf;Lle;)V

    .line 639
    .line 640
    .line 641
    invoke-virtual {v6, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 642
    .line 643
    .line 644
    move v3, v2

    .line 645
    move-object/from16 v5, v17

    .line 646
    .line 647
    move-object/from16 v1, v19

    .line 648
    .line 649
    move-object/from16 v2, v20

    .line 650
    .line 651
    const/4 v4, 0x1

    .line 652
    goto/16 :goto_6

    .line 653
    .line 654
    :catchall_0
    move-exception v0

    .line 655
    invoke-interface {v13}, Landroid/database/Cursor;->close()V

    .line 656
    .line 657
    .line 658
    throw v0

    .line 659
    :cond_e
    move-object/from16 v17, v5

    .line 660
    .line 661
    const-string v0, "Null transportName"

    .line 662
    .line 663
    invoke-static {v0}, Lkk;->n(Ljava/lang/String;)V

    .line 664
    .line 665
    .line 666
    goto :goto_d

    .line 667
    :cond_f
    move-object/from16 v17, v5

    .line 668
    .line 669
    :goto_d
    return-object v17

    .line 670
    nop

    .line 671
    :pswitch_data_0
    .packed-switch 0x1c
        :pswitch_0
    .end packed-switch
.end method

.method public final b()I
    .locals 0

    .line 1
    iget-object p0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Landroid/media/ImageReader;

    .line 4
    .line 5
    invoke-virtual {p0}, Landroid/media/ImageReader;->getWidth()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0
.end method

.method public final c()F
    .locals 9

    .line 1
    iget-object p0, p0, Lag3;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lxt;

    .line 4
    .line 5
    iget-object p0, p0, Lxt;->b:Lot;

    .line 6
    .line 7
    sget-object v0, Landroid/hardware/camera2/CameraCharacteristics;->SCALER_AVAILABLE_MAX_DIGITAL_ZOOM:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 8
    .line 9
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    const/high16 v1, 0x3f800000    # 1.0f

    .line 13
    .line 14
    invoke-static {v1}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 15
    .line 16
    .line 17
    move-result-object v2

    .line 18
    check-cast p0, Lio;

    .line 19
    .line 20
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    invoke-virtual {p0, v0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    if-eqz p0, :cond_0

    .line 28
    .line 29
    move-object v2, p0

    .line 30
    :cond_0
    check-cast v2, Ljava/lang/Float;

    .line 31
    .line 32
    invoke-virtual {v2}, Ljava/lang/Float;->floatValue()F

    .line 33
    .line 34
    .line 35
    move-result p0

    .line 36
    invoke-static {p0}, Ljava/lang/Math;->abs(F)F

    .line 37
    .line 38
    .line 39
    move-result v0

    .line 40
    float-to-double v3, v0

    .line 41
    invoke-static {p0}, Ljava/lang/Math;->abs(F)F

    .line 42
    .line 43
    .line 44
    move-result p0

    .line 45
    invoke-static {p0}, Ljava/lang/Math;->ulp(F)F

    .line 46
    .line 47
    .line 48
    move-result p0

    .line 49
    float-to-double v5, p0

    .line 50
    const-wide/high16 v7, 0x4000000000000000L    # 2.0

    .line 51
    .line 52
    mul-double/2addr v5, v7

    .line 53
    cmpg-double p0, v3, v5

    .line 54
    .line 55
    if-gez p0, :cond_2

    .line 56
    .line 57
    invoke-static {}, Lzi3;->j()Z

    .line 58
    .line 59
    .line 60
    move-result p0

    .line 61
    if-eqz p0, :cond_1

    .line 62
    .line 63
    new-instance p0, Ljava/lang/StringBuilder;

    .line 64
    .line 65
    const-string v0, "Invalid max zoom ratio of "

    .line 66
    .line 67
    invoke-direct {p0, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 68
    .line 69
    .line 70
    invoke-virtual {p0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 71
    .line 72
    .line 73
    const-string v0, " detected, defaulting to 1.0f"

    .line 74
    .line 75
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 76
    .line 77
    .line 78
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 79
    .line 80
    .line 81
    move-result-object p0

    .line 82
    const-string v0, "CXCP"

    .line 83
    .line 84
    invoke-static {v0, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 85
    .line 86
    .line 87
    :cond_1
    return v1

    .line 88
    :cond_2
    invoke-virtual {v2}, Ljava/lang/Float;->floatValue()F

    .line 89
    .line 90
    .line 91
    move-result p0

    .line 92
    return p0
.end method

.method public final close()V
    .locals 1

    .line 1
    iget-object v0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Landroid/media/ImageReader;

    .line 4
    .line 5
    invoke-virtual {v0}, Landroid/media/ImageReader;->close()V

    .line 6
    .line 7
    .line 8
    iget-object p0, p0, Lag3;->X:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast p0, Landroid/os/HandlerThread;

    .line 11
    .line 12
    invoke-virtual {p0}, Landroid/os/HandlerThread;->quitSafely()Z

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public final d(Ljava/lang/Object;)V
    .locals 8

    .line 1
    iget-byte v0, p0, Lag3;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    packed-switch v0, :pswitch_data_0

    .line 5
    .line 6
    .line 7
    check-cast p1, Lbm0;

    .line 8
    .line 9
    const-string v0, "Recorder"

    .line 10
    .line 11
    new-instance v2, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    const-string v3, "VideoEncoder is created. "

    .line 14
    .line 15
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object v2

    .line 25
    invoke-static {v0, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    if-eqz p1, :cond_a

    .line 29
    .line 30
    iget-object p1, p0, Lag3;->Z:Ljava/lang/Object;

    .line 31
    .line 32
    check-cast p1, Lbc2;

    .line 33
    .line 34
    iget-object p1, p1, Lbc2;->g:Ldc2;

    .line 35
    .line 36
    iget-object p1, p1, Ldc2;->g0:Lt53;

    .line 37
    .line 38
    iget-object v0, p0, Lag3;->X:Ljava/lang/Object;

    .line 39
    .line 40
    check-cast v0, Lt53;

    .line 41
    .line 42
    const/4 v2, 0x0

    .line 43
    const/4 v3, 0x1

    .line 44
    if-ne p1, v0, :cond_0

    .line 45
    .line 46
    move p1, v3

    .line 47
    goto :goto_0

    .line 48
    :cond_0
    move p1, v2

    .line 49
    :goto_0
    invoke-static {v1, p1}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 50
    .line 51
    .line 52
    iget-object p1, p0, Lag3;->Z:Ljava/lang/Object;

    .line 53
    .line 54
    check-cast p1, Lbc2;

    .line 55
    .line 56
    iget-object p1, p1, Lbc2;->g:Ldc2;

    .line 57
    .line 58
    iget-object p1, p1, Ldc2;->J:Lbm0;

    .line 59
    .line 60
    if-nez p1, :cond_1

    .line 61
    .line 62
    move p1, v3

    .line 63
    goto :goto_1

    .line 64
    :cond_1
    move p1, v2

    .line 65
    :goto_1
    invoke-static {v1, p1}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 66
    .line 67
    .line 68
    iget-object p1, p0, Lag3;->Z:Ljava/lang/Object;

    .line 69
    .line 70
    check-cast p1, Lbc2;

    .line 71
    .line 72
    iget-object p1, p1, Lbc2;->g:Ldc2;

    .line 73
    .line 74
    iget-object v0, p0, Lag3;->X:Ljava/lang/Object;

    .line 75
    .line 76
    check-cast v0, Lt53;

    .line 77
    .line 78
    iget-object v4, v0, Lt53;->d:Lbm0;

    .line 79
    .line 80
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 81
    .line 82
    .line 83
    iput-object v4, p1, Ldc2;->J:Lbm0;

    .line 84
    .line 85
    iget-object v5, p1, Ldc2;->m:Lfu1;

    .line 86
    .line 87
    iget-object v4, v4, Lbm0;->g:Lg8;

    .line 88
    .line 89
    check-cast v4, Lp53;

    .line 90
    .line 91
    invoke-interface {v4}, Lp53;->d()Landroid/util/Range;

    .line 92
    .line 93
    .line 94
    move-result-object v4

    .line 95
    invoke-virtual {v5, v4}, Lfu1;->b(Ljava/lang/Object;)V

    .line 96
    .line 97
    .line 98
    iget-object v4, p1, Ldc2;->J:Lbm0;

    .line 99
    .line 100
    iget-object v4, v4, Lbm0;->d:Landroid/media/MediaFormat;

    .line 101
    .line 102
    const-string v5, "bitrate"

    .line 103
    .line 104
    invoke-virtual {v4, v5}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    .line 105
    .line 106
    .line 107
    move-result v6

    .line 108
    if-eqz v6, :cond_2

    .line 109
    .line 110
    invoke-virtual {v4, v5}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    .line 111
    .line 112
    .line 113
    :cond_2
    iget v4, v0, Lt53;->g:I

    .line 114
    .line 115
    const/4 v5, 0x4

    .line 116
    if-eq v4, v5, :cond_3

    .line 117
    .line 118
    move-object v4, v1

    .line 119
    goto :goto_2

    .line 120
    :cond_3
    iget-object v4, v0, Lt53;->e:Landroid/view/Surface;

    .line 121
    .line 122
    :goto_2
    iput-object v4, p1, Ldc2;->F:Landroid/view/Surface;

    .line 123
    .line 124
    invoke-virtual {p1, v4}, Ldc2;->H(Landroid/view/Surface;)V

    .line 125
    .line 126
    .line 127
    iget-object v4, v0, Lt53;->j:Lom1;

    .line 128
    .line 129
    invoke-static {v4}, Lxf2;->f(Lom1;)Lom1;

    .line 130
    .line 131
    .line 132
    move-result-object v4

    .line 133
    new-instance v6, Ltl0;

    .line 134
    .line 135
    const/16 v7, 0x1a

    .line 136
    .line 137
    invoke-direct {v6, p1, v0, v7, v2}, Ltl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V

    .line 138
    .line 139
    .line 140
    iget-object p1, p1, Ldc2;->d:Lzj2;

    .line 141
    .line 142
    invoke-static {v4, v6, p1}, Lxf2;->a(Lom1;Ltz0;Ljava/util/concurrent/Executor;)V

    .line 143
    .line 144
    .line 145
    iget-object p0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 146
    .line 147
    check-cast p0, Lbc2;

    .line 148
    .line 149
    iget-object p0, p0, Lbc2;->g:Ldc2;

    .line 150
    .line 151
    const-string p1, "Incorrectly invoke onConfigured() in state "

    .line 152
    .line 153
    iget-object v0, p0, Ldc2;->j:Ljava/lang/Object;

    .line 154
    .line 155
    monitor-enter v0

    .line 156
    :try_start_0
    iget-object v4, p0, Ldc2;->o:Lcc2;

    .line 157
    .line 158
    invoke-virtual {v4}, Ljava/lang/Enum;->ordinal()I

    .line 159
    .line 160
    .line 161
    move-result v4

    .line 162
    packed-switch v4, :pswitch_data_1

    .line 163
    .line 164
    .line 165
    goto/16 :goto_6

    .line 166
    .line 167
    :pswitch_0
    const-string p1, "Recorder"

    .line 168
    .line 169
    const-string v4, "onConfigured() was invoked when the Recorder had encountered error"

    .line 170
    .line 171
    invoke-static {p1, v4}, Lzi3;->c(Ljava/lang/String;Ljava/lang/String;)V

    .line 172
    .line 173
    .line 174
    goto/16 :goto_6

    .line 175
    .line 176
    :pswitch_1
    new-instance p0, Ljava/lang/AssertionError;

    .line 177
    .line 178
    const-string p1, "Unexpectedly invoke onConfigured() in a STOPPING state when it\'s not waiting for a new surface."

    .line 179
    .line 180
    invoke-direct {p0, p1}, Ljava/lang/AssertionError;-><init>(Ljava/lang/Object;)V

    .line 181
    .line 182
    .line 183
    throw p0

    .line 184
    :pswitch_2
    move p1, v3

    .line 185
    goto :goto_3

    .line 186
    :pswitch_3
    move p1, v2

    .line 187
    :goto_3
    invoke-virtual {p0}, Ldc2;->M()Z

    .line 188
    .line 189
    .line 190
    move-result v4

    .line 191
    const-string v5, "Unexpectedly invoke onConfigured() when the active recording should not be retained"

    .line 192
    .line 193
    invoke-static {v5, v4}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 194
    .line 195
    .line 196
    move-object v4, v1

    .line 197
    move-object v6, v4

    .line 198
    move v5, v2

    .line 199
    move v7, v3

    .line 200
    goto :goto_7

    .line 201
    :pswitch_4
    new-instance v1, Ljava/lang/AssertionError;

    .line 202
    .line 203
    new-instance v2, Ljava/lang/StringBuilder;

    .line 204
    .line 205
    invoke-direct {v2, p1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 206
    .line 207
    .line 208
    iget-object p0, p0, Ldc2;->o:Lcc2;

    .line 209
    .line 210
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 211
    .line 212
    .line 213
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 214
    .line 215
    .line 216
    move-result-object p0

    .line 217
    invoke-direct {v1, p0}, Ljava/lang/AssertionError;-><init>(Ljava/lang/Object;)V

    .line 218
    .line 219
    .line 220
    throw v1

    .line 221
    :pswitch_5
    move p1, v3

    .line 222
    goto :goto_4

    .line 223
    :pswitch_6
    move p1, v2

    .line 224
    :goto_4
    iget-object v4, p0, Ldc2;->r:Lhf;

    .line 225
    .line 226
    if-eqz v4, :cond_4

    .line 227
    .line 228
    move-object v4, v1

    .line 229
    move-object v6, v4

    .line 230
    move v5, v2

    .line 231
    :goto_5
    move v7, v5

    .line 232
    goto :goto_7

    .line 233
    :cond_4
    iget v4, p0, Ldc2;->r0:I

    .line 234
    .line 235
    const/4 v6, 0x3

    .line 236
    if-ne v4, v6, :cond_5

    .line 237
    .line 238
    iget-object v4, p0, Ldc2;->s:Lhf;

    .line 239
    .line 240
    iput-object v1, p0, Ldc2;->s:Lhf;

    .line 241
    .line 242
    invoke-virtual {p0}, Ldc2;->D()V

    .line 243
    .line 244
    .line 245
    sget-object v6, Ldc2;->y0:Ljava/lang/RuntimeException;

    .line 246
    .line 247
    move v7, v2

    .line 248
    goto :goto_7

    .line 249
    :cond_5
    iget-object v4, p0, Ldc2;->o:Lcc2;

    .line 250
    .line 251
    invoke-virtual {p0, v4}, Ldc2;->v(Lcc2;)Lhf;

    .line 252
    .line 253
    .line 254
    move-result-object v4

    .line 255
    move-object v6, v1

    .line 256
    move v5, v2

    .line 257
    move v7, v5

    .line 258
    move-object v1, v4

    .line 259
    move-object v4, v6

    .line 260
    goto :goto_7

    .line 261
    :pswitch_7
    sget-object p1, Lcc2;->Z:Lcc2;

    .line 262
    .line 263
    invoke-virtual {p0, p1}, Ldc2;->I(Lcc2;)V

    .line 264
    .line 265
    .line 266
    :goto_6
    move-object v4, v1

    .line 267
    move-object v6, v4

    .line 268
    move p1, v2

    .line 269
    move v5, p1

    .line 270
    goto :goto_5

    .line 271
    :goto_7
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 272
    if-eqz v7, :cond_7

    .line 273
    .line 274
    iget-object v0, p0, Ldc2;->u:Lhf;

    .line 275
    .line 276
    invoke-virtual {p0, v0, v3}, Ldc2;->P(Lhf;Z)V

    .line 277
    .line 278
    .line 279
    iget-object v0, p0, Ldc2;->n:Lew1;

    .line 280
    .line 281
    invoke-virtual {v0}, Lew1;->n()J

    .line 282
    .line 283
    .line 284
    move-result-wide v0

    .line 285
    iget-object v4, p0, Ldc2;->J:Lbm0;

    .line 286
    .line 287
    invoke-virtual {v4, v0, v1}, Lbm0;->n(J)V

    .line 288
    .line 289
    .line 290
    iget-boolean v4, p0, Ldc2;->k0:Z

    .line 291
    .line 292
    if-eqz v4, :cond_6

    .line 293
    .line 294
    iget-object v4, p0, Ldc2;->u:Lhf;

    .line 295
    .line 296
    iget-object v5, v4, Lhf;->e0:Lir0;

    .line 297
    .line 298
    invoke-virtual {p0}, Ldc2;->o()Ljf;

    .line 299
    .line 300
    .line 301
    move-result-object v6

    .line 302
    new-instance v7, Ly53;

    .line 303
    .line 304
    invoke-direct {v7, v5, v6}, Lb63;-><init>(Lir0;Ljf;)V

    .line 305
    .line 306
    .line 307
    invoke-virtual {v4, v7, v3}, Lhf;->o(Lb63;Z)V

    .line 308
    .line 309
    .line 310
    iput-boolean v2, p0, Ldc2;->k0:Z

    .line 311
    .line 312
    :cond_6
    if-eqz p1, :cond_9

    .line 313
    .line 314
    iget-object p1, p0, Ldc2;->J:Lbm0;

    .line 315
    .line 316
    invoke-virtual {p1, v0, v1}, Lbm0;->f(J)V

    .line 317
    .line 318
    .line 319
    goto :goto_8

    .line 320
    :cond_7
    if-eqz v1, :cond_8

    .line 321
    .line 322
    invoke-virtual {p0, v1, p1}, Ldc2;->N(Lhf;Z)V

    .line 323
    .line 324
    .line 325
    goto :goto_8

    .line 326
    :cond_8
    if-eqz v4, :cond_9

    .line 327
    .line 328
    invoke-virtual {p0, v4, v5, v6}, Ldc2;->m(Lhf;ILjava/lang/Throwable;)V

    .line 329
    .line 330
    .line 331
    :cond_9
    :goto_8
    iput-boolean v2, p0, Ldc2;->f0:Z

    .line 332
    .line 333
    :cond_a
    return-void

    .line 334
    :goto_9
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 335
    throw p0

    .line 336
    :catchall_0
    move-exception p0

    .line 337
    goto :goto_9

    .line 338
    :pswitch_8
    check-cast p1, Ljava/lang/Void;

    .line 339
    .line 340
    iget-object p0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 341
    .line 342
    check-cast p0, Lc52;

    .line 343
    .line 344
    iput-object v1, p0, Lc52;->e:Luz0;

    .line 345
    .line 346
    return-void

    .line 347
    :pswitch_data_0
    .packed-switch 0x19
        :pswitch_8
    .end packed-switch

    .line 348
    .line 349
    .line 350
    .line 351
    .line 352
    .line 353
    :pswitch_data_1
    .packed-switch 0x0
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_4
        :pswitch_0
    .end packed-switch
.end method

.method public final e()Lcd1;
    .locals 1

    .line 1
    iget-object p0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Landroid/media/ImageReader;

    .line 4
    .line 5
    invoke-virtual {p0}, Landroid/media/ImageReader;->acquireLatestImage()Landroid/media/Image;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    if-nez p0, :cond_0

    .line 10
    .line 11
    const/4 p0, 0x0

    .line 12
    return-object p0

    .line 13
    :cond_0
    new-instance v0, Lde0;

    .line 14
    .line 15
    invoke-direct {v0, p0}, Lde0;-><init>(Landroid/media/Image;)V

    .line 16
    .line 17
    .line 18
    return-object v0
.end method

.method public final execute()Ljava/lang/Object;
    .locals 8

    .line 1
    iget-object v0, p0, Lag3;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lfc0;

    .line 4
    .line 5
    iget-object v1, p0, Lag3;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v1, Lzf;

    .line 8
    .line 9
    iget-object p0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast p0, Lle;

    .line 12
    .line 13
    iget-object v2, v0, Lfc0;->d:Lah2;

    .line 14
    .line 15
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    iget-object v3, v1, Lzf;->c:Lq52;

    .line 19
    .line 20
    iget-object v4, p0, Lle;->a:Ljava/lang/String;

    .line 21
    .line 22
    iget-object v5, v1, Lzf;->a:Ljava/lang/String;

    .line 23
    .line 24
    new-instance v6, Ljava/lang/StringBuilder;

    .line 25
    .line 26
    const-string v7, "Storing event with priority="

    .line 27
    .line 28
    invoke-direct {v6, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    invoke-virtual {v6, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    const-string v3, ", name="

    .line 35
    .line 36
    invoke-virtual {v6, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    invoke-virtual {v6, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    const-string v3, " for destination "

    .line 43
    .line 44
    invoke-virtual {v6, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    invoke-virtual {v6, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object v3

    .line 54
    const-string v4, "TransportRuntime.SQLiteEventStore"

    .line 55
    .line 56
    invoke-static {v4, v3}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 57
    .line 58
    .line 59
    new-instance v3, Lag3;

    .line 60
    .line 61
    const/16 v4, 0x1d

    .line 62
    .line 63
    invoke-direct {v3, v2, v1, p0, v4}, Lag3;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 64
    .line 65
    .line 66
    invoke-virtual {v2, v3}, Lah2;->h(Lyg2;)Ljava/lang/Object;

    .line 67
    .line 68
    .line 69
    move-result-object p0

    .line 70
    check-cast p0, Ljava/lang/Long;

    .line 71
    .line 72
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 73
    .line 74
    .line 75
    iget-object p0, v0, Lfc0;->a:Lag3;

    .line 76
    .line 77
    const/4 v0, 0x1

    .line 78
    const/4 v2, 0x0

    .line 79
    invoke-virtual {p0, v1, v0, v2}, Lag3;->R(Lzf;IZ)V

    .line 80
    .line 81
    .line 82
    const/4 p0, 0x0

    .line 83
    return-object p0
.end method

.method public final f(Ljava/util/concurrent/Executor;Lhx1;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lag3;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljava/util/HashMap;

    .line 4
    .line 5
    monitor-enter v0

    .line 6
    :try_start_0
    iget-object v1, p0, Lag3;->Y:Ljava/lang/Object;

    .line 7
    .line 8
    check-cast v1, Ljava/util/HashMap;

    .line 9
    .line 10
    invoke-virtual {v1}, Ljava/util/HashMap;->isEmpty()Z

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    iget-object v2, p0, Lag3;->Y:Ljava/lang/Object;

    .line 15
    .line 16
    check-cast v2, Ljava/util/HashMap;

    .line 17
    .line 18
    invoke-virtual {v2, p2, p1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    if-eqz v1, :cond_0

    .line 22
    .line 23
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 24
    .line 25
    .line 26
    move-result-object p1

    .line 27
    new-instance p2, Ltm1;

    .line 28
    .line 29
    const/4 v1, 0x1

    .line 30
    invoke-direct {p2, p0, v1}, Ltm1;-><init>(Lag3;B)V

    .line 31
    .line 32
    .line 33
    check-cast p1, Ly21;

    .line 34
    .line 35
    invoke-virtual {p1, p2}, Ly21;->execute(Ljava/lang/Runnable;)V

    .line 36
    .line 37
    .line 38
    goto :goto_0

    .line 39
    :cond_0
    new-instance v1, Lpl0;

    .line 40
    .line 41
    const/16 v2, 0x11

    .line 42
    .line 43
    invoke-direct {v1, p0, p2, v2}, Lpl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 44
    .line 45
    .line 46
    invoke-interface {p1, v1}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 47
    .line 48
    .line 49
    :goto_0
    monitor-exit v0

    .line 50
    return-void

    .line 51
    :goto_1
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 52
    throw p0

    .line 53
    :catchall_0
    move-exception p0

    .line 54
    goto :goto_1
.end method

.method public final g()I
    .locals 0

    .line 1
    iget-object p0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Landroid/media/ImageReader;

    .line 4
    .line 5
    invoke-virtual {p0}, Landroid/media/ImageReader;->getImageFormat()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0
.end method

.method public final getDescription()Landroid/content/ClipDescription;
    .locals 0

    .line 1
    iget-object p0, p0, Lag3;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Landroid/content/ClipDescription;

    .line 4
    .line 5
    return-object p0
.end method

.method public final getSurface()Landroid/view/Surface;
    .locals 0

    .line 1
    iget-object p0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Landroid/media/ImageReader;

    .line 4
    .line 5
    invoke-virtual {p0}, Landroid/media/ImageReader;->getSurface()Landroid/view/Surface;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method

.method public final h(Lb70;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Ldc2;

    .line 4
    .line 5
    iput-object p1, p0, Ldc2;->K:Lb70;

    .line 6
    .line 7
    return-void
.end method

.method public final i()V
    .locals 1

    .line 1
    iget-object p0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Landroid/media/ImageReader;

    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    invoke-virtual {p0, v0, v0}, Landroid/media/ImageReader;->setOnImageAvailableListener(Landroid/media/ImageReader$OnImageAvailableListener;Landroid/os/Handler;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final j()Landroid/net/Uri;
    .locals 0

    .line 1
    iget-object p0, p0, Lag3;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Landroid/net/Uri;

    .line 4
    .line 5
    return-object p0
.end method

.method public final k()F
    .locals 0

    .line 1
    const/high16 p0, 0x3f800000    # 1.0f

    .line 2
    .line 3
    return p0
.end method

.method public final l()V
    .locals 0

    .line 1
    return-void
.end method

.method public final m()Landroid/net/Uri;
    .locals 0

    .line 1
    iget-object p0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Landroid/net/Uri;

    .line 4
    .line 5
    return-object p0
.end method

.method public final n()V
    .locals 1

    .line 1
    iget-object p0, p0, Lag3;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lcn;

    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    invoke-virtual {p0, v0}, Lcn;->b(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final o(Lbl0;)V
    .locals 4

    .line 1
    iget-object v0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ldc2;

    .line 4
    .line 5
    iget-object p0, p0, Lag3;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast p0, Lhf;

    .line 8
    .line 9
    iget-object v1, p0, Lhf;->Y:Lu12;

    .line 10
    .line 11
    const/4 v2, 0x1

    .line 12
    invoke-virtual {v1, p1, v2}, Lu12;->b(Lbl0;Z)Z

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    if-nez v1, :cond_0

    .line 17
    .line 18
    invoke-interface {p1}, Ljava/lang/AutoCloseable;->close()V

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    :cond_0
    iget-object v1, v0, Ldc2;->G:Lcc;

    .line 23
    .line 24
    if-nez v1, :cond_7

    .line 25
    .line 26
    iget-boolean v1, v0, Ldc2;->v:Z

    .line 27
    .line 28
    const-string v3, "Recorder"

    .line 29
    .line 30
    if-nez v1, :cond_6

    .line 31
    .line 32
    iget-object v1, v0, Ldc2;->Z:Lbl0;

    .line 33
    .line 34
    if-eqz v1, :cond_1

    .line 35
    .line 36
    invoke-interface {v1}, Ljava/lang/AutoCloseable;->close()V

    .line 37
    .line 38
    .line 39
    const/4 v1, 0x0

    .line 40
    iput-object v1, v0, Ldc2;->Z:Lbl0;

    .line 41
    .line 42
    goto :goto_0

    .line 43
    :cond_1
    const/4 v2, 0x0

    .line 44
    :goto_0
    invoke-interface {p1}, Lbl0;->y()Z

    .line 45
    .line 46
    .line 47
    move-result v1

    .line 48
    if-eqz v1, :cond_4

    .line 49
    .line 50
    iput-object p1, v0, Ldc2;->Z:Lbl0;

    .line 51
    .line 52
    invoke-virtual {v0}, Ldc2;->t()Z

    .line 53
    .line 54
    .line 55
    move-result p1

    .line 56
    if-eqz p1, :cond_3

    .line 57
    .line 58
    iget-object p1, v0, Ldc2;->a0:Lza;

    .line 59
    .line 60
    invoke-virtual {p1}, Lza;->c()Z

    .line 61
    .line 62
    .line 63
    move-result p1

    .line 64
    if-eqz p1, :cond_3

    .line 65
    .line 66
    if-eqz v2, :cond_2

    .line 67
    .line 68
    const-string p0, "Replaced cached video keyframe with newer keyframe."

    .line 69
    .line 70
    invoke-static {v3, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 71
    .line 72
    .line 73
    return-void

    .line 74
    :cond_2
    const-string p0, "Cached video keyframe while we wait for first audio sample before starting muxer."

    .line 75
    .line 76
    invoke-static {v3, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 77
    .line 78
    .line 79
    return-void

    .line 80
    :cond_3
    const-string p1, "Received video keyframe. Starting muxer..."

    .line 81
    .line 82
    invoke-static {v3, p1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 83
    .line 84
    .line 85
    invoke-virtual {v0, p0}, Ldc2;->K(Lhf;)V

    .line 86
    .line 87
    .line 88
    return-void

    .line 89
    :cond_4
    if-eqz v2, :cond_5

    .line 90
    .line 91
    const-string p0, "Dropped cached keyframe since we have new video data and have not yet received audio data."

    .line 92
    .line 93
    invoke-static {v3, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 94
    .line 95
    .line 96
    :cond_5
    const-string p0, "Dropped video data since muxer has not yet started and data is not a keyframe."

    .line 97
    .line 98
    invoke-static {v3, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 99
    .line 100
    .line 101
    iget-object p0, v0, Ldc2;->J:Lbm0;

    .line 102
    .line 103
    iget-object v0, p0, Lbm0;->h:Lzj2;

    .line 104
    .line 105
    new-instance v1, Lol0;

    .line 106
    .line 107
    const/4 v2, 0x3

    .line 108
    invoke-direct {v1, p0, v2}, Lol0;-><init>(Lbm0;B)V

    .line 109
    .line 110
    .line 111
    invoke-virtual {v0, v1}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 112
    .line 113
    .line 114
    invoke-interface {p1}, Ljava/lang/AutoCloseable;->close()V

    .line 115
    .line 116
    .line 117
    return-void

    .line 118
    :cond_6
    const-string p0, "Drop video data since recording is stopping."

    .line 119
    .line 120
    invoke-static {v3, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 121
    .line 122
    .line 123
    invoke-interface {p1}, Ljava/lang/AutoCloseable;->close()V

    .line 124
    .line 125
    .line 126
    return-void

    .line 127
    :cond_7
    :try_start_0
    invoke-virtual {v0, p1, p0}, Ldc2;->T(Lbl0;Lhf;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 128
    .line 129
    .line 130
    invoke-interface {p1}, Ljava/lang/AutoCloseable;->close()V

    .line 131
    .line 132
    .line 133
    return-void

    .line 134
    :catchall_0
    move-exception p0

    .line 135
    :try_start_1
    invoke-interface {p1}, Ljava/lang/AutoCloseable;->close()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 136
    .line 137
    .line 138
    goto :goto_1

    .line 139
    :catchall_1
    move-exception p1

    .line 140
    invoke-virtual {p0, p1}, Ljava/lang/Throwable;->addSuppressed(Ljava/lang/Throwable;)V

    .line 141
    .line 142
    .line 143
    :goto_1
    throw p0
.end method

.method public final onFailure(Lvm;Ljava/io/IOException;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lag3;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lry1;

    .line 4
    .line 5
    iget-object p0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast p0, Lwv1;

    .line 8
    .line 9
    invoke-static {v0, p1, p2, p0}, Lry1;->access$handleException(Lry1;Lvm;Ljava/lang/Exception;Lwv1;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public final onResponse(Lvm;Lqe2;)V
    .locals 6

    .line 1
    iget-object v0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lwv1;

    .line 4
    .line 5
    const-string v1, "Unexpected HTTP code "

    .line 6
    .line 7
    iget-object v2, p0, Lag3;->X:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast v2, Lqy1;

    .line 10
    .line 11
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtime()J

    .line 12
    .line 13
    .line 14
    move-result-wide v3

    .line 15
    iput-wide v3, v2, Lqy1;->i:J

    .line 16
    .line 17
    iget-object v3, p2, Lqe2;->d0:Lte2;

    .line 18
    .line 19
    iget-object p0, p0, Lag3;->Y:Ljava/lang/Object;

    .line 20
    .line 21
    check-cast p0, Lry1;

    .line 22
    .line 23
    if-eqz v3, :cond_5

    .line 24
    .line 25
    :try_start_0
    invoke-virtual {p2}, Lqe2;->e()Z

    .line 26
    .line 27
    .line 28
    move-result v4

    .line 29
    if-nez v4, :cond_0

    .line 30
    .line 31
    new-instance v2, Ljava/lang/StringBuilder;

    .line 32
    .line 33
    invoke-direct {v2, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    invoke-virtual {v2, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object v1

    .line 43
    invoke-static {p0, v1, p2}, Lry1;->access$makeExceptionFromResponse(Lry1;Ljava/lang/String;Lqe2;)Ljava/io/IOException;

    .line 44
    .line 45
    .line 46
    move-result-object p2

    .line 47
    invoke-static {p0, p1, p2, v0}, Lry1;->access$handleException(Lry1;Lvm;Ljava/lang/Exception;Lwv1;)V

    .line 48
    .line 49
    .line 50
    goto :goto_1

    .line 51
    :cond_0
    sget-object v1, Lgm;->c:Lxt2;

    .line 52
    .line 53
    const-string v1, "Content-Range"

    .line 54
    .line 55
    iget-object p2, p2, Lqe2;->c0:Lh31;

    .line 56
    .line 57
    invoke-virtual {p2, v1}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object p2

    .line 61
    if-nez p2, :cond_1

    .line 62
    .line 63
    const/4 p2, 0x0

    .line 64
    :cond_1
    invoke-static {p2}, Ldw3;->a(Ljava/lang/String;)Lgm;

    .line 65
    .line 66
    .line 67
    move-result-object p2

    .line 68
    if-eqz p2, :cond_3

    .line 69
    .line 70
    iget v1, p2, Lgm;->a:I

    .line 71
    .line 72
    if-nez v1, :cond_2

    .line 73
    .line 74
    iget v1, p2, Lgm;->b:I

    .line 75
    .line 76
    const v4, 0x7fffffff

    .line 77
    .line 78
    .line 79
    if-eq v1, v4, :cond_3

    .line 80
    .line 81
    :cond_2
    iput-object p2, v2, Lbr0;->g:Lgm;

    .line 82
    .line 83
    const/16 p2, 0x8

    .line 84
    .line 85
    iput-byte p2, v2, Lbr0;->f:B

    .line 86
    .line 87
    :cond_3
    invoke-virtual {v3}, Lte2;->contentLength()J

    .line 88
    .line 89
    .line 90
    move-result-wide v1

    .line 91
    const-wide/16 v4, 0x0

    .line 92
    .line 93
    cmp-long p2, v1, v4

    .line 94
    .line 95
    if-gez p2, :cond_4

    .line 96
    .line 97
    const/4 p2, 0x0

    .line 98
    goto :goto_0

    .line 99
    :cond_4
    invoke-virtual {v3}, Lte2;->contentLength()J

    .line 100
    .line 101
    .line 102
    move-result-wide v1

    .line 103
    long-to-int p2, v1

    .line 104
    :goto_0
    invoke-virtual {v3}, Lte2;->byteStream()Ljava/io/InputStream;

    .line 105
    .line 106
    .line 107
    move-result-object v1

    .line 108
    move-object v2, v0

    .line 109
    check-cast v2, Ltl0;

    .line 110
    .line 111
    invoke-virtual {v2, v1, p2}, Ltl0;->N(Ljava/io/InputStream;I)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 112
    .line 113
    .line 114
    goto :goto_1

    .line 115
    :catch_0
    move-exception p2

    .line 116
    :try_start_1
    invoke-static {p0, p1, p2, v0}, Lry1;->access$handleException(Lry1;Lvm;Ljava/lang/Exception;Lwv1;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 117
    .line 118
    .line 119
    :goto_1
    invoke-interface {v3}, Ljava/io/Closeable;->close()V

    .line 120
    .line 121
    .line 122
    return-void

    .line 123
    :catchall_0
    move-exception p0

    .line 124
    :try_start_2
    throw p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 125
    :catchall_1
    move-exception p1

    .line 126
    invoke-static {v3, p0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 127
    .line 128
    .line 129
    throw p1

    .line 130
    :cond_5
    new-instance v1, Ljava/lang/StringBuilder;

    .line 131
    .line 132
    const-string v2, "Response body null: "

    .line 133
    .line 134
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 135
    .line 136
    .line 137
    invoke-virtual {v1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 138
    .line 139
    .line 140
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 141
    .line 142
    .line 143
    move-result-object v1

    .line 144
    invoke-static {p0, v1, p2}, Lry1;->access$makeExceptionFromResponse(Lry1;Ljava/lang/String;Lqe2;)Ljava/io/IOException;

    .line 145
    .line 146
    .line 147
    move-result-object p2

    .line 148
    invoke-static {p0, p1, p2, v0}, Lry1;->access$handleException(Lry1;Lvm;Ljava/lang/Exception;Lwv1;)V

    .line 149
    .line 150
    .line 151
    return-void
.end method

.method public final p()Lom1;
    .locals 2

    .line 1
    new-instance v0, Lb70;

    .line 2
    .line 3
    const/16 v1, 0x13

    .line 4
    .line 5
    invoke-direct {v0, p0, v1}, Lb70;-><init>(Ljava/lang/Object;B)V

    .line 6
    .line 7
    .line 8
    invoke-static {v0}, Lkw3;->a(Ldn;)Lfn;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0
.end method

.method public final q()Landroid/graphics/Rect;
    .locals 1

    .line 1
    iget-object v0, p0, Lag3;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Landroid/graphics/Rect;

    .line 4
    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    iget-object p0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast p0, Landroid/graphics/Rect;

    .line 10
    .line 11
    return-object p0

    .line 12
    :cond_0
    return-object v0
.end method

.method public final r()Ljava/lang/Object;
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return-object p0
.end method

.method public final s(Lcn;)Ljava/lang/Object;
    .locals 2

    .line 1
    new-instance v0, Ln4;

    .line 2
    .line 3
    const/16 v1, 0xc

    .line 4
    .line 5
    invoke-direct {v0, p0, v1}, Ln4;-><init>(Ljava/lang/Object;B)V

    .line 6
    .line 7
    .line 8
    invoke-static {}, Lif0;->a()Lif0;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    invoke-virtual {p1, v0, v1}, Lcn;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 13
    .line 14
    .line 15
    iget-object v0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 16
    .line 17
    check-cast v0, Lx21;

    .line 18
    .line 19
    iget-object v0, v0, Lx21;->W:Ljava/util/concurrent/atomic/AtomicReference;

    .line 20
    .line 21
    invoke-virtual {v0, p1}, Ljava/util/concurrent/atomic/AtomicReference;->set(Ljava/lang/Object;)V

    .line 22
    .line 23
    .line 24
    new-instance p1, Ljava/lang/StringBuilder;

    .line 25
    .line 26
    const-string v0, "HandlerScheduledFuture-"

    .line 27
    .line 28
    invoke-direct {p1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    iget-object p0, p0, Lag3;->Y:Ljava/lang/Object;

    .line 32
    .line 33
    check-cast p0, Ljava/util/concurrent/Callable;

    .line 34
    .line 35
    invoke-virtual {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    return-object p0
.end method

.method public final t(Lv23;)Lad0;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object p0, Landroid/hardware/camera2/CaptureRequest;->SCALER_CROP_REGION:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 5
    .line 6
    invoke-static {p0}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    invoke-interface {p1, p0}, Lv23;->h(Ljava/util/List;)Lad0;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0
.end method

.method public final toString()Ljava/lang/String;
    .locals 5

    .line 1
    iget-byte v0, p0, Lag3;->W:B

    .line 2
    .line 3
    sparse-switch v0, :sswitch_data_0

    .line 4
    .line 5
    .line 6
    invoke-super {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0

    .line 11
    :sswitch_0
    new-instance v0, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    const/16 v1, 0x20

    .line 14
    .line 15
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(I)V

    .line 16
    .line 17
    .line 18
    iget-object v1, p0, Lag3;->X:Ljava/lang/Object;

    .line 19
    .line 20
    check-cast v1, Ljava/lang/String;

    .line 21
    .line 22
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const/16 v1, 0x7b

    .line 26
    .line 27
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    iget-object p0, p0, Lag3;->Y:Ljava/lang/Object;

    .line 31
    .line 32
    check-cast p0, Lag3;

    .line 33
    .line 34
    const-string v1, ""

    .line 35
    .line 36
    :goto_0
    iget-object p0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 37
    .line 38
    check-cast p0, Lag3;

    .line 39
    .line 40
    if-eqz p0, :cond_2

    .line 41
    .line 42
    iget-object v2, p0, Lag3;->Y:Ljava/lang/Object;

    .line 43
    .line 44
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    iget-object v1, p0, Lag3;->X:Ljava/lang/Object;

    .line 48
    .line 49
    check-cast v1, Ljava/lang/String;

    .line 50
    .line 51
    if-eqz v1, :cond_0

    .line 52
    .line 53
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 54
    .line 55
    .line 56
    const/16 v1, 0x3d

    .line 57
    .line 58
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 59
    .line 60
    .line 61
    :cond_0
    if-eqz v2, :cond_1

    .line 62
    .line 63
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 64
    .line 65
    .line 66
    move-result-object v1

    .line 67
    invoke-virtual {v1}, Ljava/lang/Class;->isArray()Z

    .line 68
    .line 69
    .line 70
    move-result v1

    .line 71
    if-eqz v1, :cond_1

    .line 72
    .line 73
    filled-new-array {v2}, [Ljava/lang/Object;

    .line 74
    .line 75
    .line 76
    move-result-object v1

    .line 77
    invoke-static {v1}, Ljava/util/Arrays;->deepToString([Ljava/lang/Object;)Ljava/lang/String;

    .line 78
    .line 79
    .line 80
    move-result-object v1

    .line 81
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    .line 82
    .line 83
    .line 84
    move-result v2

    .line 85
    const/4 v3, 0x1

    .line 86
    sub-int/2addr v2, v3

    .line 87
    invoke-virtual {v0, v1, v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/CharSequence;II)Ljava/lang/StringBuilder;

    .line 88
    .line 89
    .line 90
    goto :goto_1

    .line 91
    :cond_1
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 92
    .line 93
    .line 94
    :goto_1
    const-string v1, ", "

    .line 95
    .line 96
    goto :goto_0

    .line 97
    :cond_2
    const/16 p0, 0x7d

    .line 98
    .line 99
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 100
    .line 101
    .line 102
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 103
    .line 104
    .line 105
    move-result-object p0

    .line 106
    return-object p0

    .line 107
    :sswitch_1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 108
    .line 109
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 110
    .line 111
    .line 112
    iget-object p0, p0, Lag3;->X:Ljava/lang/Object;

    .line 113
    .line 114
    check-cast p0, Ljava/util/ArrayList;

    .line 115
    .line 116
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 117
    .line 118
    .line 119
    move-result v1

    .line 120
    const/4 v2, 0x0

    .line 121
    const/4 v3, 0x0

    .line 122
    :goto_2
    if-ge v3, v1, :cond_4

    .line 123
    .line 124
    invoke-virtual {p0, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 125
    .line 126
    .line 127
    move-result-object v4

    .line 128
    add-int/lit8 v3, v3, 0x1

    .line 129
    .line 130
    check-cast v4, Lys1;

    .line 131
    .line 132
    if-eqz v2, :cond_3

    .line 133
    .line 134
    const-string v2, ","

    .line 135
    .line 136
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 137
    .line 138
    .line 139
    :cond_3
    invoke-virtual {v4}, Lys1;->toString()Ljava/lang/String;

    .line 140
    .line 141
    .line 142
    move-result-object v2

    .line 143
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 144
    .line 145
    .line 146
    move-object v2, v4

    .line 147
    goto :goto_2

    .line 148
    :cond_4
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 149
    .line 150
    .line 151
    move-result-object p0

    .line 152
    return-object p0

    .line 153
    :sswitch_data_0
    .sparse-switch
        0x14 -> :sswitch_1
        0x17 -> :sswitch_0
    .end sparse-switch
.end method

.method public final u(Lhd1;Ljava/util/concurrent/Executor;)V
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
    iget-object v0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast v0, Landroid/media/ImageReader;

    .line 10
    .line 11
    new-instance v1, Lu5;

    .line 12
    .line 13
    invoke-direct {v1, p2, p1, p0}, Lu5;-><init>(Ljava/util/concurrent/Executor;Lhd1;Lag3;)V

    .line 14
    .line 15
    .line 16
    iget-object p0, p0, Lag3;->Y:Ljava/lang/Object;

    .line 17
    .line 18
    check-cast p0, Landroid/os/Handler;

    .line 19
    .line 20
    invoke-virtual {v0, v1, p0}, Landroid/media/ImageReader;->setOnImageAvailableListener(Landroid/media/ImageReader$OnImageAvailableListener;Landroid/os/Handler;)V

    .line 21
    .line 22
    .line 23
    return-void
.end method

.method public final v(Lzk0;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lag3;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lcn;

    .line 4
    .line 5
    invoke-virtual {p0, p1}, Lcn;->d(Ljava/lang/Throwable;)Z

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public final w(FLv23;)Lad0;
    .locals 7

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 5
    .line 6
    check-cast v0, Landroid/graphics/Rect;

    .line 7
    .line 8
    invoke-static {p1}, Ljava/lang/Math;->abs(F)F

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    float-to-double v1, v1

    .line 13
    invoke-static {p1}, Ljava/lang/Math;->abs(F)F

    .line 14
    .line 15
    .line 16
    move-result v3

    .line 17
    invoke-static {v3}, Ljava/lang/Math;->ulp(F)F

    .line 18
    .line 19
    .line 20
    move-result v3

    .line 21
    float-to-double v3, v3

    .line 22
    const-wide/high16 v5, 0x4000000000000000L    # 2.0

    .line 23
    .line 24
    mul-double/2addr v3, v5

    .line 25
    cmpg-double v1, v1, v3

    .line 26
    .line 27
    if-gez v1, :cond_1

    .line 28
    .line 29
    invoke-static {}, Lzi3;->j()Z

    .line 30
    .line 31
    .line 32
    move-result p1

    .line 33
    if-eqz p1, :cond_0

    .line 34
    .line 35
    const-string p1, "ZoomCompat: Invalid zoom ratio of 0.0f passed in, defaulting to 1.0f"

    .line 36
    .line 37
    const-string v1, "CXCP"

    .line 38
    .line 39
    invoke-static {v1, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 40
    .line 41
    .line 42
    :cond_0
    const/high16 p1, 0x3f800000    # 1.0f

    .line 43
    .line 44
    :cond_1
    invoke-virtual {v0}, Landroid/graphics/Rect;->width()I

    .line 45
    .line 46
    .line 47
    move-result v1

    .line 48
    int-to-float v1, v1

    .line 49
    div-float/2addr v1, p1

    .line 50
    invoke-virtual {v0}, Landroid/graphics/Rect;->height()I

    .line 51
    .line 52
    .line 53
    move-result v2

    .line 54
    int-to-float v2, v2

    .line 55
    div-float/2addr v2, p1

    .line 56
    invoke-virtual {v0}, Landroid/graphics/Rect;->width()I

    .line 57
    .line 58
    .line 59
    move-result p1

    .line 60
    int-to-float p1, p1

    .line 61
    sub-float/2addr p1, v1

    .line 62
    const/high16 v3, 0x40000000    # 2.0f

    .line 63
    .line 64
    div-float/2addr p1, v3

    .line 65
    invoke-virtual {v0}, Landroid/graphics/Rect;->height()I

    .line 66
    .line 67
    .line 68
    move-result v0

    .line 69
    int-to-float v0, v0

    .line 70
    sub-float/2addr v0, v2

    .line 71
    div-float/2addr v0, v3

    .line 72
    new-instance v3, Landroid/graphics/Rect;

    .line 73
    .line 74
    float-to-int v4, p1

    .line 75
    float-to-int v5, v0

    .line 76
    add-float/2addr p1, v1

    .line 77
    float-to-int p1, p1

    .line 78
    add-float/2addr v0, v2

    .line 79
    float-to-int v0, v0

    .line 80
    invoke-direct {v3, v4, v5, p1, v0}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 81
    .line 82
    .line 83
    iput-object v3, p0, Lag3;->Y:Ljava/lang/Object;

    .line 84
    .line 85
    sget-object p0, Landroid/hardware/camera2/CaptureRequest;->SCALER_CROP_REGION:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 86
    .line 87
    invoke-static {p0, v3}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 88
    .line 89
    .line 90
    move-result-object p0

    .line 91
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 92
    .line 93
    .line 94
    sget-object p1, Lt23;->b:La50;

    .line 95
    .line 96
    invoke-interface {p2, p0, p1}, Lv23;->j(Ljava/util/Map;La50;)Lad0;

    .line 97
    .line 98
    .line 99
    move-result-object p0

    .line 100
    return-object p0
.end method

.method public final x()I
    .locals 0

    .line 1
    iget-object p0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Landroid/media/ImageReader;

    .line 4
    .line 5
    invoke-virtual {p0}, Landroid/media/ImageReader;->getMaxImages()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0
.end method

.method public final y(Lhx1;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lag3;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljava/util/HashMap;

    .line 4
    .line 5
    monitor-enter v0

    .line 6
    :try_start_0
    iget-object v1, p0, Lag3;->Y:Ljava/lang/Object;

    .line 7
    .line 8
    check-cast v1, Ljava/util/HashMap;

    .line 9
    .line 10
    invoke-virtual {v1, p1}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    iget-object p1, p0, Lag3;->Y:Ljava/lang/Object;

    .line 14
    .line 15
    check-cast p1, Ljava/util/HashMap;

    .line 16
    .line 17
    invoke-virtual {p1}, Ljava/util/HashMap;->isEmpty()Z

    .line 18
    .line 19
    .line 20
    move-result p1

    .line 21
    if-eqz p1, :cond_0

    .line 22
    .line 23
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 24
    .line 25
    .line 26
    move-result-object p1

    .line 27
    new-instance v1, Ltm1;

    .line 28
    .line 29
    const/4 v2, 0x0

    .line 30
    invoke-direct {v1, p0, v2}, Ltm1;-><init>(Lag3;B)V

    .line 31
    .line 32
    .line 33
    check-cast p1, Ly21;

    .line 34
    .line 35
    invoke-virtual {p1, v1}, Ly21;->execute(Ljava/lang/Runnable;)V

    .line 36
    .line 37
    .line 38
    :cond_0
    monitor-exit v0

    .line 39
    return-void

    .line 40
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 41
    throw p0

    .line 42
    :catchall_0
    move-exception p0

    .line 43
    goto :goto_0
.end method

.method public final z()Lcd1;
    .locals 1

    .line 1
    iget-object p0, p0, Lag3;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Landroid/media/ImageReader;

    .line 4
    .line 5
    invoke-virtual {p0}, Landroid/media/ImageReader;->acquireNextImage()Landroid/media/Image;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    if-nez p0, :cond_0

    .line 10
    .line 11
    const/4 p0, 0x0

    .line 12
    return-object p0

    .line 13
    :cond_0
    new-instance v0, Lde0;

    .line 14
    .line 15
    invoke-direct {v0, p0}, Lde0;-><init>(Landroid/media/Image;)V

    .line 16
    .line 17
    .line 18
    return-object v0
.end method
