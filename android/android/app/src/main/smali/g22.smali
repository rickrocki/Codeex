.class public final synthetic Lg22;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:D

.field public final synthetic X:D

.field public final synthetic Y:D

.field public final synthetic Z:D

.field public final synthetic a0:Lcom/facebook/react/bridge/Promise;

.field public final synthetic b0:Lcom/dsh/mobile/PhotoPrepModule;

.field public final synthetic c0:Ljava/io/File;

.field public final synthetic d0:Ljava/lang/String;

.field public final synthetic e0:I

.field public final synthetic f0:D

.field public final synthetic g0:Z


# direct methods
.method public synthetic constructor <init>(DDDDLcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/PhotoPrepModule;Ljava/io/File;Ljava/lang/String;IDZ)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-wide p1, p0, Lg22;->W:D

    .line 5
    .line 6
    iput-wide p3, p0, Lg22;->X:D

    .line 7
    .line 8
    iput-wide p5, p0, Lg22;->Y:D

    .line 9
    .line 10
    iput-wide p7, p0, Lg22;->Z:D

    .line 11
    .line 12
    iput-object p9, p0, Lg22;->a0:Lcom/facebook/react/bridge/Promise;

    .line 13
    .line 14
    iput-object p10, p0, Lg22;->b0:Lcom/dsh/mobile/PhotoPrepModule;

    .line 15
    .line 16
    iput-object p11, p0, Lg22;->c0:Ljava/io/File;

    .line 17
    .line 18
    iput-object p12, p0, Lg22;->d0:Ljava/lang/String;

    .line 19
    .line 20
    iput p13, p0, Lg22;->e0:I

    .line 21
    .line 22
    iput-wide p14, p0, Lg22;->f0:D

    .line 23
    .line 24
    move/from16 p1, p16

    .line 25
    .line 26
    iput-boolean p1, p0, Lg22;->g0:Z

    .line 27
    .line 28
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 18

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-wide v13, v0, Lg22;->f0:D

    .line 4
    .line 5
    iget-boolean v15, v0, Lg22;->g0:Z

    .line 6
    .line 7
    iget-wide v1, v0, Lg22;->W:D

    .line 8
    .line 9
    move-wide v4, v1

    .line 10
    iget-wide v2, v0, Lg22;->X:D

    .line 11
    .line 12
    move-wide v6, v4

    .line 13
    iget-wide v4, v0, Lg22;->Y:D

    .line 14
    .line 15
    move-wide v8, v6

    .line 16
    iget-wide v6, v0, Lg22;->Z:D

    .line 17
    .line 18
    move-wide v9, v8

    .line 19
    iget-object v8, v0, Lg22;->a0:Lcom/facebook/react/bridge/Promise;

    .line 20
    .line 21
    move-wide v10, v9

    .line 22
    iget-object v9, v0, Lg22;->b0:Lcom/dsh/mobile/PhotoPrepModule;

    .line 23
    .line 24
    move-wide v11, v10

    .line 25
    iget-object v10, v0, Lg22;->c0:Ljava/io/File;

    .line 26
    .line 27
    move-wide/from16 v16, v11

    .line 28
    .line 29
    iget-object v11, v0, Lg22;->d0:Ljava/lang/String;

    .line 30
    .line 31
    iget v12, v0, Lg22;->e0:I

    .line 32
    .line 33
    move-wide/from16 v0, v16

    .line 34
    .line 35
    invoke-static/range {v0 .. v15}, Lcom/dsh/mobile/PhotoPrepModule;->e(DDDDLcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/PhotoPrepModule;Ljava/io/File;Ljava/lang/String;IDZ)V

    .line 36
    .line 37
    .line 38
    return-void
.end method
