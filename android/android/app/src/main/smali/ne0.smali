.class public final synthetic Lne0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:Lcom/facebook/react/devsupport/DevSupportManagerBase;

.field public final synthetic X:Ljava/lang/String;

.field public final synthetic Y:[Lcom/facebook/react/devsupport/interfaces/StackFrame;

.field public final synthetic Z:I

.field public final synthetic a0:Lcom/facebook/react/devsupport/interfaces/ErrorType;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/devsupport/DevSupportManagerBase;Ljava/lang/String;[Lcom/facebook/react/devsupport/interfaces/StackFrame;ILcom/facebook/react/devsupport/interfaces/ErrorType;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lne0;->W:Lcom/facebook/react/devsupport/DevSupportManagerBase;

    .line 5
    .line 6
    iput-object p2, p0, Lne0;->X:Ljava/lang/String;

    .line 7
    .line 8
    iput-object p3, p0, Lne0;->Y:[Lcom/facebook/react/devsupport/interfaces/StackFrame;

    .line 9
    .line 10
    iput p4, p0, Lne0;->Z:I

    .line 11
    .line 12
    iput-object p5, p0, Lne0;->a0:Lcom/facebook/react/devsupport/interfaces/ErrorType;

    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 4

    .line 1
    iget v0, p0, Lne0;->Z:I

    .line 2
    .line 3
    iget-object v1, p0, Lne0;->a0:Lcom/facebook/react/devsupport/interfaces/ErrorType;

    .line 4
    .line 5
    iget-object v2, p0, Lne0;->W:Lcom/facebook/react/devsupport/DevSupportManagerBase;

    .line 6
    .line 7
    iget-object v3, p0, Lne0;->X:Ljava/lang/String;

    .line 8
    .line 9
    iget-object p0, p0, Lne0;->Y:[Lcom/facebook/react/devsupport/interfaces/StackFrame;

    .line 10
    .line 11
    invoke-static {v2, v3, p0, v0, v1}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->n(Lcom/facebook/react/devsupport/DevSupportManagerBase;Ljava/lang/String;[Lcom/facebook/react/devsupport/interfaces/StackFrame;ILcom/facebook/react/devsupport/interfaces/ErrorType;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method
