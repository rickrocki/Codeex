.class public final synthetic Lcom/dsh/mobile/m;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:Lcom/dsh/mobile/TaskKeepAliveService;

.field public final synthetic X:Ljava/lang/String;

.field public final synthetic Y:Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;

.field public final synthetic Z:Ljava/util/List;

.field public final synthetic a0:I

.field public final synthetic b0:Lkotlin/jvm/functions/Function1;


# direct methods
.method public synthetic constructor <init>(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;Ljava/util/List;ILkotlin/jvm/functions/Function1;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/dsh/mobile/m;->W:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 5
    .line 6
    iput-object p2, p0, Lcom/dsh/mobile/m;->X:Ljava/lang/String;

    .line 7
    .line 8
    iput-object p3, p0, Lcom/dsh/mobile/m;->Y:Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;

    .line 9
    .line 10
    iput-object p4, p0, Lcom/dsh/mobile/m;->Z:Ljava/util/List;

    .line 11
    .line 12
    iput p5, p0, Lcom/dsh/mobile/m;->a0:I

    .line 13
    .line 14
    iput-object p6, p0, Lcom/dsh/mobile/m;->b0:Lkotlin/jvm/functions/Function1;

    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 6

    .line 1
    iget v4, p0, Lcom/dsh/mobile/m;->a0:I

    .line 2
    .line 3
    iget-object v5, p0, Lcom/dsh/mobile/m;->b0:Lkotlin/jvm/functions/Function1;

    .line 4
    .line 5
    iget-object v0, p0, Lcom/dsh/mobile/m;->W:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 6
    .line 7
    iget-object v1, p0, Lcom/dsh/mobile/m;->X:Ljava/lang/String;

    .line 8
    .line 9
    iget-object v2, p0, Lcom/dsh/mobile/m;->Y:Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;

    .line 10
    .line 11
    iget-object v3, p0, Lcom/dsh/mobile/m;->Z:Ljava/util/List;

    .line 12
    .line 13
    invoke-static/range {v0 .. v5}, Lcom/dsh/mobile/TaskKeepAliveService;->j(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;Lcom/dsh/mobile/TaskKeepAliveService$ParsedConfig;Ljava/util/List;ILkotlin/jvm/functions/Function1;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method
