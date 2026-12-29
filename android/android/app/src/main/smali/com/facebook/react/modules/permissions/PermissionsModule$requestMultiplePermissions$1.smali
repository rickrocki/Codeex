.class public final Lcom/facebook/react/modules/permissions/PermissionsModule$requestMultiplePermissions$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/bridge/Callback;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/facebook/react/modules/permissions/PermissionsModule;->requestMultiplePermissions(Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Promise;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic $grantedPermissions:Lcom/facebook/react/bridge/WritableNativeMap;

.field final synthetic $permissionsToCheck:Ljava/util/ArrayList;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/ArrayList<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field final synthetic $promise:Lcom/facebook/react/bridge/Promise;

.field final synthetic this$0:Lcom/facebook/react/modules/permissions/PermissionsModule;


# direct methods
.method public constructor <init>(Ljava/util/ArrayList;Lcom/facebook/react/bridge/WritableNativeMap;Lcom/facebook/react/modules/permissions/PermissionsModule;Lcom/facebook/react/bridge/Promise;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/ArrayList<",
            "Ljava/lang/String;",
            ">;",
            "Lcom/facebook/react/bridge/WritableNativeMap;",
            "Lcom/facebook/react/modules/permissions/PermissionsModule;",
            "Lcom/facebook/react/bridge/Promise;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/facebook/react/modules/permissions/PermissionsModule$requestMultiplePermissions$1;->$permissionsToCheck:Ljava/util/ArrayList;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/facebook/react/modules/permissions/PermissionsModule$requestMultiplePermissions$1;->$grantedPermissions:Lcom/facebook/react/bridge/WritableNativeMap;

    .line 4
    .line 5
    iput-object p3, p0, Lcom/facebook/react/modules/permissions/PermissionsModule$requestMultiplePermissions$1;->this$0:Lcom/facebook/react/modules/permissions/PermissionsModule;

    .line 6
    .line 7
    iput-object p4, p0, Lcom/facebook/react/modules/permissions/PermissionsModule$requestMultiplePermissions$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 8
    .line 9
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 10
    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public varargs invoke([Ljava/lang/Object;)V
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    aget-object v1, p1, v0

    .line 6
    .line 7
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    check-cast v1, [I

    .line 11
    .line 12
    const/4 v2, 0x1

    .line 13
    aget-object p1, p1, v2

    .line 14
    .line 15
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    check-cast p1, Lcom/facebook/react/modules/core/PermissionAwareActivity;

    .line 19
    .line 20
    iget-object v2, p0, Lcom/facebook/react/modules/permissions/PermissionsModule$requestMultiplePermissions$1;->$permissionsToCheck:Ljava/util/ArrayList;

    .line 21
    .line 22
    invoke-interface {v2}, Ljava/util/Collection;->size()I

    .line 23
    .line 24
    .line 25
    move-result v2

    .line 26
    :goto_0
    if-ge v0, v2, :cond_2

    .line 27
    .line 28
    iget-object v3, p0, Lcom/facebook/react/modules/permissions/PermissionsModule$requestMultiplePermissions$1;->$permissionsToCheck:Ljava/util/ArrayList;

    .line 29
    .line 30
    invoke-virtual {v3, v0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object v3

    .line 34
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 35
    .line 36
    .line 37
    check-cast v3, Ljava/lang/String;

    .line 38
    .line 39
    array-length v4, v1

    .line 40
    if-le v4, v0, :cond_0

    .line 41
    .line 42
    aget v4, v1, v0

    .line 43
    .line 44
    if-nez v4, :cond_0

    .line 45
    .line 46
    iget-object v4, p0, Lcom/facebook/react/modules/permissions/PermissionsModule$requestMultiplePermissions$1;->$grantedPermissions:Lcom/facebook/react/bridge/WritableNativeMap;

    .line 47
    .line 48
    iget-object v5, p0, Lcom/facebook/react/modules/permissions/PermissionsModule$requestMultiplePermissions$1;->this$0:Lcom/facebook/react/modules/permissions/PermissionsModule;

    .line 49
    .line 50
    invoke-static {v5}, Lcom/facebook/react/modules/permissions/PermissionsModule;->access$getGRANTED$p(Lcom/facebook/react/modules/permissions/PermissionsModule;)Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object v5

    .line 54
    invoke-virtual {v4, v3, v5}, Lcom/facebook/react/bridge/WritableNativeMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 55
    .line 56
    .line 57
    goto :goto_1

    .line 58
    :cond_0
    invoke-interface {p1, v3}, Lcom/facebook/react/modules/core/PermissionAwareActivity;->shouldShowRequestPermissionRationale(Ljava/lang/String;)Z

    .line 59
    .line 60
    .line 61
    move-result v4

    .line 62
    iget-object v5, p0, Lcom/facebook/react/modules/permissions/PermissionsModule$requestMultiplePermissions$1;->$grantedPermissions:Lcom/facebook/react/bridge/WritableNativeMap;

    .line 63
    .line 64
    if-eqz v4, :cond_1

    .line 65
    .line 66
    iget-object v4, p0, Lcom/facebook/react/modules/permissions/PermissionsModule$requestMultiplePermissions$1;->this$0:Lcom/facebook/react/modules/permissions/PermissionsModule;

    .line 67
    .line 68
    invoke-static {v4}, Lcom/facebook/react/modules/permissions/PermissionsModule;->access$getDENIED$p(Lcom/facebook/react/modules/permissions/PermissionsModule;)Ljava/lang/String;

    .line 69
    .line 70
    .line 71
    move-result-object v4

    .line 72
    invoke-virtual {v5, v3, v4}, Lcom/facebook/react/bridge/WritableNativeMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 73
    .line 74
    .line 75
    goto :goto_1

    .line 76
    :cond_1
    iget-object v4, p0, Lcom/facebook/react/modules/permissions/PermissionsModule$requestMultiplePermissions$1;->this$0:Lcom/facebook/react/modules/permissions/PermissionsModule;

    .line 77
    .line 78
    invoke-static {v4}, Lcom/facebook/react/modules/permissions/PermissionsModule;->access$getNEVER_ASK_AGAIN$p(Lcom/facebook/react/modules/permissions/PermissionsModule;)Ljava/lang/String;

    .line 79
    .line 80
    .line 81
    move-result-object v4

    .line 82
    invoke-virtual {v5, v3, v4}, Lcom/facebook/react/bridge/WritableNativeMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 83
    .line 84
    .line 85
    :goto_1
    add-int/lit8 v0, v0, 0x1

    .line 86
    .line 87
    goto :goto_0

    .line 88
    :cond_2
    iget-object p1, p0, Lcom/facebook/react/modules/permissions/PermissionsModule$requestMultiplePermissions$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 89
    .line 90
    iget-object p0, p0, Lcom/facebook/react/modules/permissions/PermissionsModule$requestMultiplePermissions$1;->$grantedPermissions:Lcom/facebook/react/bridge/WritableNativeMap;

    .line 91
    .line 92
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 93
    .line 94
    .line 95
    return-void
.end method
