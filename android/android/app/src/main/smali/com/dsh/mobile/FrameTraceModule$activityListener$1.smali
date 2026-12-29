.class public final Lcom/dsh/mobile/FrameTraceModule$activityListener$1;
.super Lcom/facebook/react/bridge/BaseActivityEventListener;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/FrameTraceModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/dsh/mobile/FrameTraceModule;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/FrameTraceModule;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/FrameTraceModule$activityListener$1;->this$0:Lcom/dsh/mobile/FrameTraceModule;

    .line 2
    .line 3
    invoke-direct {p0}, Lcom/facebook/react/bridge/BaseActivityEventListener;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public onActivityResult(Landroid/app/Activity;IILandroid/content/Intent;)V
    .locals 21

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move/from16 v1, p2

    .line 4
    .line 5
    move/from16 v2, p3

    .line 6
    .line 7
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    iget-object v3, v0, Lcom/dsh/mobile/FrameTraceModule$activityListener$1;->this$0:Lcom/dsh/mobile/FrameTraceModule;

    .line 11
    .line 12
    invoke-static {v3}, Lcom/dsh/mobile/FrameTraceModule;->access$getPickerId$p(Lcom/dsh/mobile/FrameTraceModule;)I

    .line 13
    .line 14
    .line 15
    move-result v3

    .line 16
    if-eqz v3, :cond_6

    .line 17
    .line 18
    const/16 v3, 0x32cb

    .line 19
    .line 20
    const/16 v4, 0x32c9

    .line 21
    .line 22
    if-eq v1, v3, :cond_0

    .line 23
    .line 24
    if-ne v1, v4, :cond_6

    .line 25
    .line 26
    :cond_0
    iget-object v3, v0, Lcom/dsh/mobile/FrameTraceModule$activityListener$1;->this$0:Lcom/dsh/mobile/FrameTraceModule;

    .line 27
    .line 28
    invoke-static {v3}, Lcom/dsh/mobile/FrameTraceModule;->access$getPickerId$p(Lcom/dsh/mobile/FrameTraceModule;)I

    .line 29
    .line 30
    .line 31
    move-result v3

    .line 32
    iget-object v0, v0, Lcom/dsh/mobile/FrameTraceModule$activityListener$1;->this$0:Lcom/dsh/mobile/FrameTraceModule;

    .line 33
    .line 34
    const/4 v5, 0x0

    .line 35
    invoke-static {v0, v5}, Lcom/dsh/mobile/FrameTraceModule;->access$setPickerId$p(Lcom/dsh/mobile/FrameTraceModule;I)V

    .line 36
    .line 37
    .line 38
    const/4 v0, -0x1

    .line 39
    if-ne v2, v0, :cond_4

    .line 40
    .line 41
    if-eqz p4, :cond_2

    .line 42
    .line 43
    invoke-virtual/range {p4 .. p4}, Landroid/content/Intent;->getClipData()Landroid/content/ClipData;

    .line 44
    .line 45
    .line 46
    move-result-object v6

    .line 47
    if-eqz v6, :cond_1

    .line 48
    .line 49
    invoke-virtual {v6}, Landroid/content/ClipData;->getItemCount()I

    .line 50
    .line 51
    .line 52
    move-result v5

    .line 53
    goto :goto_1

    .line 54
    :cond_1
    invoke-virtual/range {p4 .. p4}, Landroid/content/Intent;->getData()Landroid/net/Uri;

    .line 55
    .line 56
    .line 57
    move-result-object v6

    .line 58
    goto :goto_0

    .line 59
    :cond_2
    const/4 v6, 0x0

    .line 60
    :goto_0
    const/4 v7, 0x1

    .line 61
    if-nez v6, :cond_3

    .line 62
    .line 63
    if-ne v1, v4, :cond_4

    .line 64
    .line 65
    :cond_3
    move v5, v7

    .line 66
    :cond_4
    :goto_1
    sget-object v6, Lcom/dsh/mobile/ActionTraceRecorder;->INSTANCE:Lcom/dsh/mobile/ActionTraceRecorder;

    .line 67
    .line 68
    int-to-double v8, v3

    .line 69
    int-to-double v10, v5

    .line 70
    if-ne v2, v0, :cond_5

    .line 71
    .line 72
    const-string v0, "returned"

    .line 73
    .line 74
    :goto_2
    move-object/from16 v16, v0

    .line 75
    .line 76
    goto :goto_3

    .line 77
    :cond_5
    const-string v0, "cancel"

    .line 78
    .line 79
    goto :goto_2

    .line 80
    :goto_3
    const/16 v19, 0x58

    .line 81
    .line 82
    const/16 v20, 0x0

    .line 83
    .line 84
    const-string v7, "native:media:picker-result"

    .line 85
    .line 86
    const-wide/16 v12, 0x0

    .line 87
    .line 88
    const-wide/16 v14, 0x0

    .line 89
    .line 90
    const-wide/16 v17, 0x0

    .line 91
    .line 92
    invoke-static/range {v6 .. v20}, Lcom/dsh/mobile/ActionTraceRecorder;->record$default(Lcom/dsh/mobile/ActionTraceRecorder;Ljava/lang/String;DDDDLjava/lang/String;DILjava/lang/Object;)V

    .line 93
    .line 94
    .line 95
    :cond_6
    return-void
.end method
